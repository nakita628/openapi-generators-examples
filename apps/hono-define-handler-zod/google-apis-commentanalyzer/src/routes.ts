import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TextEntrySchema = z
  .object({
    text: z.string().meta({ description: 'UTF-8 encoded text.' }).exactOptional(),
    type: z
      .enum(['TEXT_TYPE_UNSPECIFIED', 'PLAIN_TEXT', 'HTML'])
      .meta({ description: 'Type of the text field.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a body of text.' })

export type TextEntry = z.infer<typeof TextEntrySchema>

export const ArticleAndParentCommentSchema = z
  .object({
    article: TextEntrySchema.meta({
      description:
        'The source content about which the comment was made (article text, article summary, video transcript, etc).',
    }).exactOptional(),
    parentComment: TextEntrySchema.meta({
      description:
        'Refers to text that is a direct parent of the source comment, such as in a one-deep threaded message board. This field will only be present for comments that are replies to other comments and will not be populated for direct comments on the article_text.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A type of context specific to a comment left on a single-threaded comment message board, where comments are either a top level comment or the child of a top level comment.',
  })

export type ArticleAndParentComment = z.infer<typeof ArticleAndParentCommentSchema>

export const ContextSchema = z
  .object({
    articleAndParentComment: ArticleAndParentCommentSchema.meta({
      description:
        'Information about the source for which the original comment was made, and any parent comment info.',
    }).exactOptional(),
    entries: z
      .array(TextEntrySchema)
      .meta({
        description: 'A list of messages. For example, a linear comments section or forum thread.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Context is typically something that a Comment is referencing or replying to (such as an article, or previous comment). Note: Populate only ONE OF the following fields. The oneof syntax cannot be used because that would require nesting entries inside another message and breaking backwards compatibility. The server will return an error if more than one of the following fields is present.',
  })

export type Context = z.infer<typeof ContextSchema>

export const AttributeParametersSchema = z
  .object({
    scoreThreshold: z
      .float32()
      .meta({
        description:
          "Don't return scores for this attribute that are below this threshold. If unset, a default threshold will be applied. A FloatValue wrapper is used to distinguish between 0 vs. default/unset.",
      })
      .exactOptional(),
    scoreType: z
      .enum(['SCORE_TYPE_UNSPECIFIED', 'PROBABILITY', 'STD_DEV_SCORE', 'PERCENTILE', 'RAW'])
      .meta({
        description: 'What type of scores to return. If unset, defaults to probability scores.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configurable parameters for attribute scoring.' })

export type AttributeParameters = z.infer<typeof AttributeParametersSchema>

export const AnalyzeCommentRequestSchema = z
  .object({
    clientToken: z
      .string()
      .meta({ description: 'Opaque token that is echoed from the request to the response.' })
      .exactOptional(),
    comment: TextEntrySchema.meta({ description: 'The comment to analyze.' }).exactOptional(),
    communityId: z
      .string()
      .meta({
        description:
          "Optional identifier associating this AnalyzeCommentRequest with a particular client's community. Different communities may have different norms and rules. Specifying this value enables us to explore building community-specific models for clients.",
      })
      .exactOptional(),
    context: ContextSchema.meta({ description: 'The context of the comment.' }).exactOptional(),
    doNotStore: z
      .boolean()
      .meta({
        description:
          'Do not store the comment or context sent in this request. By default, the service may store comments/context for debugging purposes.',
      })
      .exactOptional(),
    dropUnsupportedAttributes: z
      .boolean()
      .meta({
        description:
          'If specified, any requested attribute that is requested but not supported for the language detected will be dropped from the returned scores instead of returning an error.',
      })
      .exactOptional(),
    languages: z
      .array(z.string())
      .meta({
        description:
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Specifying multiple languages means the text contains multiple lanugages. Both ISO and BCP-47 language codes are accepted. The server returns an error if no language was specified and language detection fails. The server also returns an error if the languages (either specified by the caller, or auto-detected) are not *all* supported by the service.',
      })
      .exactOptional(),
    requestedAttributes: z
      .record(z.string(), AttributeParametersSchema)
      .meta({
        description:
          'Specification of requested attributes. The AttributeParameters serve as configuration for each associated attribute. The map keys are attribute names. The available attributes may be different on each RFE installation, and can be seen by calling ListAttributes (see above). For the prod installation, known as Perspective API, see https://developers.perspectiveapi.com/s/about-the-api-model-cards.',
      })
      .exactOptional(),
    sessionId: z
      .string()
      .meta({
        description:
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
      })
      .exactOptional(),
    spanAnnotations: z
      .boolean()
      .meta({
        description:
          'An advisory parameter that will return span annotations if the model is capable of providing scores with sub-comment resolution. This will likely increase the size of the returned message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The comment analysis request message. Next ID: 11' })

export type AnalyzeCommentRequest = z.infer<typeof AnalyzeCommentRequestSchema>

export const ScoreSchema = z
  .object({
    type: z
      .enum(['SCORE_TYPE_UNSPECIFIED', 'PROBABILITY', 'STD_DEV_SCORE', 'PERCENTILE', 'RAW'])
      .meta({ description: 'The type of the above value.' })
      .exactOptional(),
    value: z
      .float32()
      .meta({ description: 'Score value. Semantics described by type below.' })
      .exactOptional(),
  })
  .meta({ description: 'Analysis scores are described by a value and a ScoreType.' })

export type Score = z.infer<typeof ScoreSchema>

export const SpanScoreSchema = z
  .object({
    begin: z
      .int32()
      .meta({
        description:
          '"begin" and "end" describe the span of the original text that the attribute score applies to. The values are the UTF-16 codepoint range. "end" is exclusive. For example, with the text "Hi there", the begin/end pair (0,2) describes the text "Hi". If "begin" and "end" are unset, the score applies to the full text.',
      })
      .exactOptional(),
    end: z.int32().exactOptional(),
    score: ScoreSchema.meta({ description: 'The score value.' }).exactOptional(),
  })
  .meta({ description: 'This is a single score for a given span of text.' })

export type SpanScore = z.infer<typeof SpanScoreSchema>

export const AttributeScoresSchema = z
  .object({
    spanScores: z.array(SpanScoreSchema).meta({ description: 'Per-span scores.' }).exactOptional(),
    summaryScore: ScoreSchema.meta({
      description: 'Overall score for comment as a whole.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This holds score values for a single attribute. It contains both per-span scores as well as an overall summary score..',
  })

export type AttributeScores = z.infer<typeof AttributeScoresSchema>

export const AnalyzeCommentResponseSchema = z
  .object({
    attributeScores: z
      .record(z.string(), AttributeScoresSchema)
      .meta({
        description:
          'Scores for the requested attributes. The map keys are attribute names (same as the requested_attribute field in AnalyzeCommentRequest, for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc).',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({ description: 'Same token from the original AnalyzeCommentRequest.' })
      .exactOptional(),
    detectedLanguages: z
      .array(z.string())
      .meta({
        description:
          'Contains the languages detected from the text content, sorted in order of likelihood.',
      })
      .exactOptional(),
    languages: z
      .array(z.string())
      .meta({
        description:
          'The language(s) used by CommentAnalyzer service to choose which Model to use when analyzing the comment. Might better be called "effective_languages". The logic used to make the choice is as follows: if !Request.languages.empty() effective_languages = Request.languages else effective_languages = detected_languages[0]',
      })
      .exactOptional(),
  })
  .meta({ description: 'The comment analysis response message.' })

export type AnalyzeCommentResponse = z.infer<typeof AnalyzeCommentResponseSchema>

export const SuggestCommentScoreRequestSchema = z
  .object({
    attributeScores: z
      .record(z.string(), AttributeScoresSchema)
      .meta({
        description:
          'Attribute scores for the comment. The map keys are attribute names, same as the requested_attribute field in AnalyzeCommentRequest (for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc.). This field has the same type as the `attribute_scores` field in AnalyzeCommentResponse. To specify an overall attribute score for the entire comment as a whole, use the `summary_score` field of the mapped AttributeScores object. To specify scores on specific subparts of the comment, use the `span_scores` field. All SpanScore objects must have begin and end fields set. All Score objects must be explicitly set (for binary classification, use the score values 0 and 1). If Score objects don\'t include a ScoreType, `PROBABILITY` is assumed. `attribute_scores` must not be empty. The mapped AttributeScores objects also must not be empty. An `INVALID_ARGUMENT` error is returned for all malformed requests.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({ description: 'Opaque token that is echoed from the request to the response.' })
      .exactOptional(),
    comment: TextEntrySchema.meta({ description: 'The comment being scored.' }).exactOptional(),
    communityId: z
      .string()
      .meta({
        description:
          'Optional identifier associating this comment score suggestion with a particular sub-community. Different communities may have different norms and rules. Specifying this value enables training community-specific models.',
      })
      .exactOptional(),
    context: ContextSchema.meta({ description: 'The context of the comment.' }).exactOptional(),
    languages: z
      .array(z.string())
      .meta({
        description:
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Both ISO and BCP-47 language codes are accepted.',
      })
      .exactOptional(),
    sessionId: z
      .string()
      .meta({
        description:
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The comment score suggestion request message.' })

export type SuggestCommentScoreRequest = z.infer<typeof SuggestCommentScoreRequestSchema>

export const SuggestCommentScoreResponseSchema = z
  .object({
    clientToken: z
      .string()
      .meta({ description: 'Same token from the original SuggestCommentScoreRequest.' })
      .exactOptional(),
    detectedLanguages: z
      .array(z.string())
      .meta({ description: 'The list of languages detected from the comment text.' })
      .exactOptional(),
    requestedLanguages: z
      .array(z.string())
      .meta({ description: 'The list of languages provided in the request.' })
      .exactOptional(),
  })
  .meta({ description: 'The comment score suggestion response message.' })

export type SuggestCommentScoreResponse = z.infer<typeof SuggestCommentScoreResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AnalyzeCommentRequestSchema,
  response: AnalyzeCommentResponseSchema,
})

export const postV1alpha1CommentsSuggestscoreHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SuggestCommentScoreRequestSchema,
  response: SuggestCommentScoreResponseSchema,
})
