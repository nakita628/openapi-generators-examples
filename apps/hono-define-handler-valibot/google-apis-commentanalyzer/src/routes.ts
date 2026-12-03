import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TextEntrySchema = v.pipe(
  v.partial(
    v.object({
      text: v.pipe(v.string(), v.description('UTF-8 encoded text.')),
      type: v.pipe(
        v.picklist(['TEXT_TYPE_UNSPECIFIED', 'PLAIN_TEXT', 'HTML']),
        v.description('Type of the text field.'),
      ),
    }),
  ),
  v.description('Represents a body of text.'),
)

export type TextEntry = v.InferOutput<typeof TextEntrySchema>

export const ArticleAndParentCommentSchema = v.pipe(
  v.partial(
    v.object({
      article: v.pipe(
        TextEntrySchema,
        v.description(
          'The source content about which the comment was made (article text, article summary, video transcript, etc).',
        ),
      ),
      parentComment: v.pipe(
        TextEntrySchema,
        v.description(
          'Refers to text that is a direct parent of the source comment, such as in a one-deep threaded message board. This field will only be present for comments that are replies to other comments and will not be populated for direct comments on the article_text.',
        ),
      ),
    }),
  ),
  v.description(
    'A type of context specific to a comment left on a single-threaded comment message board, where comments are either a top level comment or the child of a top level comment.',
  ),
)

export type ArticleAndParentComment = v.InferOutput<typeof ArticleAndParentCommentSchema>

export const ContextSchema = v.pipe(
  v.partial(
    v.object({
      articleAndParentComment: v.pipe(
        ArticleAndParentCommentSchema,
        v.description(
          'Information about the source for which the original comment was made, and any parent comment info.',
        ),
      ),
      entries: v.pipe(
        v.array(TextEntrySchema),
        v.description(
          'A list of messages. For example, a linear comments section or forum thread.',
        ),
      ),
    }),
  ),
  v.description(
    'Context is typically something that a Comment is referencing or replying to (such as an article, or previous comment). Note: Populate only ONE OF the following fields. The oneof syntax cannot be used because that would require nesting entries inside another message and breaking backwards compatibility. The server will return an error if more than one of the following fields is present.',
  ),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const AttributeParametersSchema = v.pipe(
  v.partial(
    v.object({
      scoreThreshold: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          "Don't return scores for this attribute that are below this threshold. If unset, a default threshold will be applied. A FloatValue wrapper is used to distinguish between 0 vs. default/unset.",
        ),
      ),
      scoreType: v.pipe(
        v.picklist(['SCORE_TYPE_UNSPECIFIED', 'PROBABILITY', 'STD_DEV_SCORE', 'PERCENTILE', 'RAW']),
        v.description('What type of scores to return. If unset, defaults to probability scores.'),
      ),
    }),
  ),
  v.description('Configurable parameters for attribute scoring.'),
)

export type AttributeParameters = v.InferOutput<typeof AttributeParametersSchema>

export const AnalyzeCommentRequestSchema = v.pipe(
  v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.description('Opaque token that is echoed from the request to the response.'),
      ),
      comment: v.pipe(TextEntrySchema, v.description('The comment to analyze.')),
      communityId: v.pipe(
        v.string(),
        v.description(
          "Optional identifier associating this AnalyzeCommentRequest with a particular client's community. Different communities may have different norms and rules. Specifying this value enables us to explore building community-specific models for clients.",
        ),
      ),
      context: v.pipe(ContextSchema, v.description('The context of the comment.')),
      doNotStore: v.pipe(
        v.boolean(),
        v.description(
          'Do not store the comment or context sent in this request. By default, the service may store comments/context for debugging purposes.',
        ),
      ),
      dropUnsupportedAttributes: v.pipe(
        v.boolean(),
        v.description(
          'If specified, any requested attribute that is requested but not supported for the language detected will be dropped from the returned scores instead of returning an error.',
        ),
      ),
      languages: v.pipe(
        v.array(v.string()),
        v.description(
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Specifying multiple languages means the text contains multiple lanugages. Both ISO and BCP-47 language codes are accepted. The server returns an error if no language was specified and language detection fails. The server also returns an error if the languages (either specified by the caller, or auto-detected) are not *all* supported by the service.',
        ),
      ),
      requestedAttributes: v.pipe(
        v.record(v.string(), AttributeParametersSchema),
        v.description(
          'Specification of requested attributes. The AttributeParameters serve as configuration for each associated attribute. The map keys are attribute names. The available attributes may be different on each RFE installation, and can be seen by calling ListAttributes (see above). For the prod installation, known as Perspective API, see https://developers.perspectiveapi.com/s/about-the-api-model-cards.',
        ),
      ),
      sessionId: v.pipe(
        v.string(),
        v.description(
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
        ),
      ),
      spanAnnotations: v.pipe(
        v.boolean(),
        v.description(
          'An advisory parameter that will return span annotations if the model is capable of providing scores with sub-comment resolution. This will likely increase the size of the returned message.',
        ),
      ),
    }),
  ),
  v.description('The comment analysis request message. Next ID: 11'),
)

export type AnalyzeCommentRequest = v.InferOutput<typeof AnalyzeCommentRequestSchema>

export const ScoreSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['SCORE_TYPE_UNSPECIFIED', 'PROBABILITY', 'STD_DEV_SCORE', 'PERCENTILE', 'RAW']),
        v.description('The type of the above value.'),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Score value. Semantics described by type below.'),
      ),
    }),
  ),
  v.description('Analysis scores are described by a value and a ScoreType.'),
)

export type Score = v.InferOutput<typeof ScoreSchema>

export const SpanScoreSchema = v.pipe(
  v.partial(
    v.object({
      begin: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '"begin" and "end" describe the span of the original text that the attribute score applies to. The values are the UTF-16 codepoint range. "end" is exclusive. For example, with the text "Hi there", the begin/end pair (0,2) describes the text "Hi". If "begin" and "end" are unset, the score applies to the full text.',
        ),
      ),
      end: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      score: v.pipe(ScoreSchema, v.description('The score value.')),
    }),
  ),
  v.description('This is a single score for a given span of text.'),
)

export type SpanScore = v.InferOutput<typeof SpanScoreSchema>

export const AttributeScoresSchema = v.pipe(
  v.partial(
    v.object({
      spanScores: v.pipe(v.array(SpanScoreSchema), v.description('Per-span scores.')),
      summaryScore: v.pipe(ScoreSchema, v.description('Overall score for comment as a whole.')),
    }),
  ),
  v.description(
    'This holds score values for a single attribute. It contains both per-span scores as well as an overall summary score..',
  ),
)

export type AttributeScores = v.InferOutput<typeof AttributeScoresSchema>

export const AnalyzeCommentResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributeScores: v.pipe(
        v.record(v.string(), AttributeScoresSchema),
        v.description(
          'Scores for the requested attributes. The map keys are attribute names (same as the requested_attribute field in AnalyzeCommentRequest, for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc).',
        ),
      ),
      clientToken: v.pipe(
        v.string(),
        v.description('Same token from the original AnalyzeCommentRequest.'),
      ),
      detectedLanguages: v.pipe(
        v.array(v.string()),
        v.description(
          'Contains the languages detected from the text content, sorted in order of likelihood.',
        ),
      ),
      languages: v.pipe(
        v.array(v.string()),
        v.description(
          'The language(s) used by CommentAnalyzer service to choose which Model to use when analyzing the comment. Might better be called "effective_languages". The logic used to make the choice is as follows: if !Request.languages.empty() effective_languages = Request.languages else effective_languages = detected_languages[0]',
        ),
      ),
    }),
  ),
  v.description('The comment analysis response message.'),
)

export type AnalyzeCommentResponse = v.InferOutput<typeof AnalyzeCommentResponseSchema>

export const SuggestCommentScoreRequestSchema = v.pipe(
  v.partial(
    v.object({
      attributeScores: v.pipe(
        v.record(v.string(), AttributeScoresSchema),
        v.description(
          'Attribute scores for the comment. The map keys are attribute names, same as the requested_attribute field in AnalyzeCommentRequest (for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc.). This field has the same type as the `attribute_scores` field in AnalyzeCommentResponse. To specify an overall attribute score for the entire comment as a whole, use the `summary_score` field of the mapped AttributeScores object. To specify scores on specific subparts of the comment, use the `span_scores` field. All SpanScore objects must have begin and end fields set. All Score objects must be explicitly set (for binary classification, use the score values 0 and 1). If Score objects don\'t include a ScoreType, `PROBABILITY` is assumed. `attribute_scores` must not be empty. The mapped AttributeScores objects also must not be empty. An `INVALID_ARGUMENT` error is returned for all malformed requests.',
        ),
      ),
      clientToken: v.pipe(
        v.string(),
        v.description('Opaque token that is echoed from the request to the response.'),
      ),
      comment: v.pipe(TextEntrySchema, v.description('The comment being scored.')),
      communityId: v.pipe(
        v.string(),
        v.description(
          'Optional identifier associating this comment score suggestion with a particular sub-community. Different communities may have different norms and rules. Specifying this value enables training community-specific models.',
        ),
      ),
      context: v.pipe(ContextSchema, v.description('The context of the comment.')),
      languages: v.pipe(
        v.array(v.string()),
        v.description(
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Both ISO and BCP-47 language codes are accepted.',
        ),
      ),
      sessionId: v.pipe(
        v.string(),
        v.description(
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
        ),
      ),
    }),
  ),
  v.description('The comment score suggestion request message.'),
)

export type SuggestCommentScoreRequest = v.InferOutput<typeof SuggestCommentScoreRequestSchema>

export const SuggestCommentScoreResponseSchema = v.pipe(
  v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.description('Same token from the original SuggestCommentScoreRequest.'),
      ),
      detectedLanguages: v.pipe(
        v.array(v.string()),
        v.description('The list of languages detected from the comment text.'),
      ),
      requestedLanguages: v.pipe(
        v.array(v.string()),
        v.description('The list of languages provided in the request.'),
      ),
    }),
  ),
  v.description('The comment score suggestion response message.'),
)

export type SuggestCommentScoreResponse = v.InferOutput<typeof SuggestCommentScoreResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1alpha1CommentsAnalyzeHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AnalyzeCommentRequestSchema,
  response: AnalyzeCommentResponseSchema,
})

export const postV1alpha1CommentsSuggestscoreHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SuggestCommentScoreRequestSchema,
  response: SuggestCommentScoreResponseSchema,
})
