import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TextEntrySchema = type({
  'text?': type('string').describe('UTF-8 encoded text.'),
  'type?': type("'TEXT_TYPE_UNSPECIFIED' | 'PLAIN_TEXT' | 'HTML'").describe(
    'Type of the text field.',
  ),
}).describe('Represents a body of text.')

export type TextEntry = typeof TextEntrySchema.infer

export const ArticleAndParentCommentSchema = type({
  'article?': TextEntrySchema.describe(
    'The source content about which the comment was made (article text, article summary, video transcript, etc).',
  ),
  'parentComment?': TextEntrySchema.describe(
    'Refers to text that is a direct parent of the source comment, such as in a one-deep threaded message board. This field will only be present for comments that are replies to other comments and will not be populated for direct comments on the article_text.',
  ),
}).describe(
  'A type of context specific to a comment left on a single-threaded comment message board, where comments are either a top level comment or the child of a top level comment.',
)

export type ArticleAndParentComment = typeof ArticleAndParentCommentSchema.infer

export const ContextSchema = type({
  'articleAndParentComment?': ArticleAndParentCommentSchema.describe(
    'Information about the source for which the original comment was made, and any parent comment info.',
  ),
  'entries?': type(TextEntrySchema)
    .array()
    .describe('A list of messages. For example, a linear comments section or forum thread.'),
}).describe(
  'Context is typically something that a Comment is referencing or replying to (such as an article, or previous comment). Note: Populate only ONE OF the following fields. The oneof syntax cannot be used because that would require nesting entries inside another message and breaking backwards compatibility. The server will return an error if more than one of the following fields is present.',
)

export type Context = typeof ContextSchema.infer

export const AttributeParametersSchema = type({
  'scoreThreshold?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Don't return scores for this attribute that are below this threshold. If unset, a default threshold will be applied. A FloatValue wrapper is used to distinguish between 0 vs. default/unset.",
    ),
  'scoreType?': type(
    "'SCORE_TYPE_UNSPECIFIED' | 'PROBABILITY' | 'STD_DEV_SCORE' | 'PERCENTILE' | 'RAW'",
  ).describe('What type of scores to return. If unset, defaults to probability scores.'),
}).describe('Configurable parameters for attribute scoring.')

export type AttributeParameters = typeof AttributeParametersSchema.infer

export const AnalyzeCommentRequestSchema = type({
  'clientToken?': type('string').describe(
    'Opaque token that is echoed from the request to the response.',
  ),
  'comment?': TextEntrySchema.describe('The comment to analyze.'),
  'communityId?': type('string').describe(
    "Optional identifier associating this AnalyzeCommentRequest with a particular client's community. Different communities may have different norms and rules. Specifying this value enables us to explore building community-specific models for clients.",
  ),
  'context?': ContextSchema.describe('The context of the comment.'),
  'doNotStore?': type('boolean').describe(
    'Do not store the comment or context sent in this request. By default, the service may store comments/context for debugging purposes.',
  ),
  'dropUnsupportedAttributes?': type('boolean').describe(
    'If specified, any requested attribute that is requested but not supported for the language detected will be dropped from the returned scores instead of returning an error.',
  ),
  'languages?': type('string[]').describe(
    'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Specifying multiple languages means the text contains multiple lanugages. Both ISO and BCP-47 language codes are accepted. The server returns an error if no language was specified and language detection fails. The server also returns an error if the languages (either specified by the caller, or auto-detected) are not *all* supported by the service.',
  ),
  'requestedAttributes?': type({ '[string]': AttributeParametersSchema }).describe(
    'Specification of requested attributes. The AttributeParameters serve as configuration for each associated attribute. The map keys are attribute names. The available attributes may be different on each RFE installation, and can be seen by calling ListAttributes (see above). For the prod installation, known as Perspective API, see https://developers.perspectiveapi.com/s/about-the-api-model-cards.',
  ),
  'sessionId?': type('string').describe(
    'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
  ),
  'spanAnnotations?': type('boolean').describe(
    'An advisory parameter that will return span annotations if the model is capable of providing scores with sub-comment resolution. This will likely increase the size of the returned message.',
  ),
}).describe('The comment analysis request message. Next ID: 11')

export type AnalyzeCommentRequest = typeof AnalyzeCommentRequestSchema.infer

export const ScoreSchema = type({
  'type?': type(
    "'SCORE_TYPE_UNSPECIFIED' | 'PROBABILITY' | 'STD_DEV_SCORE' | 'PERCENTILE' | 'RAW'",
  ).describe('The type of the above value.'),
  'value?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score value. Semantics described by type below.'),
}).describe('Analysis scores are described by a value and a ScoreType.')

export type Score = typeof ScoreSchema.infer

export const SpanScoreSchema = type({
  'begin?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '"begin" and "end" describe the span of the original text that the attribute score applies to. The values are the UTF-16 codepoint range. "end" is exclusive. For example, with the text "Hi there", the begin/end pair (0,2) describes the text "Hi". If "begin" and "end" are unset, the score applies to the full text.',
  ),
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'score?': ScoreSchema.describe('The score value.'),
}).describe('This is a single score for a given span of text.')

export type SpanScore = typeof SpanScoreSchema.infer

export const AttributeScoresSchema = type({
  'spanScores?': type(SpanScoreSchema).array().describe('Per-span scores.'),
  'summaryScore?': ScoreSchema.describe('Overall score for comment as a whole.'),
}).describe(
  'This holds score values for a single attribute. It contains both per-span scores as well as an overall summary score..',
)

export type AttributeScores = typeof AttributeScoresSchema.infer

export const AnalyzeCommentResponseSchema = type({
  'attributeScores?': type({ '[string]': AttributeScoresSchema }).describe(
    'Scores for the requested attributes. The map keys are attribute names (same as the requested_attribute field in AnalyzeCommentRequest, for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc).',
  ),
  'clientToken?': type('string').describe('Same token from the original AnalyzeCommentRequest.'),
  'detectedLanguages?': type('string[]').describe(
    'Contains the languages detected from the text content, sorted in order of likelihood.',
  ),
  'languages?': type('string[]').describe(
    'The language(s) used by CommentAnalyzer service to choose which Model to use when analyzing the comment. Might better be called "effective_languages". The logic used to make the choice is as follows: if !Request.languages.empty() effective_languages = Request.languages else effective_languages = detected_languages[0]',
  ),
}).describe('The comment analysis response message.')

export type AnalyzeCommentResponse = typeof AnalyzeCommentResponseSchema.infer

export const SuggestCommentScoreRequestSchema = type({
  'attributeScores?': type({ '[string]': AttributeScoresSchema }).describe(
    'Attribute scores for the comment. The map keys are attribute names, same as the requested_attribute field in AnalyzeCommentRequest (for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc.). This field has the same type as the `attribute_scores` field in AnalyzeCommentResponse. To specify an overall attribute score for the entire comment as a whole, use the `summary_score` field of the mapped AttributeScores object. To specify scores on specific subparts of the comment, use the `span_scores` field. All SpanScore objects must have begin and end fields set. All Score objects must be explicitly set (for binary classification, use the score values 0 and 1). If Score objects don\'t include a ScoreType, `PROBABILITY` is assumed. `attribute_scores` must not be empty. The mapped AttributeScores objects also must not be empty. An `INVALID_ARGUMENT` error is returned for all malformed requests.',
  ),
  'clientToken?': type('string').describe(
    'Opaque token that is echoed from the request to the response.',
  ),
  'comment?': TextEntrySchema.describe('The comment being scored.'),
  'communityId?': type('string').describe(
    'Optional identifier associating this comment score suggestion with a particular sub-community. Different communities may have different norms and rules. Specifying this value enables training community-specific models.',
  ),
  'context?': ContextSchema.describe('The context of the comment.'),
  'languages?': type('string[]').describe(
    'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Both ISO and BCP-47 language codes are accepted.',
  ),
  'sessionId?': type('string').describe(
    'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
  ),
}).describe('The comment score suggestion request message.')

export type SuggestCommentScoreRequest = typeof SuggestCommentScoreRequestSchema.infer

export const SuggestCommentScoreResponseSchema = type({
  'clientToken?': type('string').describe(
    'Same token from the original SuggestCommentScoreRequest.',
  ),
  'detectedLanguages?': type('string[]').describe(
    'The list of languages detected from the comment text.',
  ),
  'requestedLanguages?': type('string[]').describe(
    'The list of languages provided in the request.',
  ),
}).describe('The comment score suggestion response message.')

export type SuggestCommentScoreResponse = typeof SuggestCommentScoreResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyzeCommentRequestSchema['~standard'] },
  response: { '~standard': AnalyzeCommentResponseSchema['~standard'] },
})

export const postV1alpha1CommentsSuggestscoreHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SuggestCommentScoreRequestSchema['~standard'] },
  response: { '~standard': SuggestCommentScoreResponseSchema['~standard'] },
})
