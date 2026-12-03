import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const TextEntrySchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String.annotate({ description: 'UTF-8 encoded text.' })),
  type: Schema.optionalKey(
    Schema.Literals(['TEXT_TYPE_UNSPECIFIED', 'PLAIN_TEXT', 'HTML']).annotate({
      description: 'Type of the text field.',
    }),
  ),
}).annotate({ description: 'Represents a body of text.' })

export type TextEntry = Schema.Schema.Type<typeof TextEntrySchema>

export const ArticleAndParentCommentSchema = Schema.Struct({
  article: Schema.optionalKey(
    TextEntrySchema.annotate({
      description:
        'The source content about which the comment was made (article text, article summary, video transcript, etc).',
    }),
  ),
  parentComment: Schema.optionalKey(
    TextEntrySchema.annotate({
      description:
        'Refers to text that is a direct parent of the source comment, such as in a one-deep threaded message board. This field will only be present for comments that are replies to other comments and will not be populated for direct comments on the article_text.',
    }),
  ),
}).annotate({
  description:
    'A type of context specific to a comment left on a single-threaded comment message board, where comments are either a top level comment or the child of a top level comment.',
})

export type ArticleAndParentComment = Schema.Schema.Type<typeof ArticleAndParentCommentSchema>

export const ContextSchema = Schema.Struct({
  articleAndParentComment: Schema.optionalKey(
    ArticleAndParentCommentSchema.annotate({
      description:
        'Information about the source for which the original comment was made, and any parent comment info.',
    }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(TextEntrySchema).annotate({
      description: 'A list of messages. For example, a linear comments section or forum thread.',
    }),
  ),
}).annotate({
  description:
    'Context is typically something that a Comment is referencing or replying to (such as an article, or previous comment). Note: Populate only ONE OF the following fields. The oneof syntax cannot be used because that would require nesting entries inside another message and breaking backwards compatibility. The server will return an error if more than one of the following fields is present.',
})

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const AttributeParametersSchema = Schema.Struct({
  scoreThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Don't return scores for this attribute that are below this threshold. If unset, a default threshold will be applied. A FloatValue wrapper is used to distinguish between 0 vs. default/unset.",
    }),
  ),
  scoreType: Schema.optionalKey(
    Schema.Literals([
      'SCORE_TYPE_UNSPECIFIED',
      'PROBABILITY',
      'STD_DEV_SCORE',
      'PERCENTILE',
      'RAW',
    ]).annotate({
      description: 'What type of scores to return. If unset, defaults to probability scores.',
    }),
  ),
}).annotate({ description: 'Configurable parameters for attribute scoring.' })

export type AttributeParameters = Schema.Schema.Type<typeof AttributeParametersSchema>

export const AnalyzeCommentRequestSchema = Schema.Struct({
  clientToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Opaque token that is echoed from the request to the response.',
    }),
  ),
  comment: Schema.optionalKey(TextEntrySchema.annotate({ description: 'The comment to analyze.' })),
  communityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional identifier associating this AnalyzeCommentRequest with a particular client's community. Different communities may have different norms and rules. Specifying this value enables us to explore building community-specific models for clients.",
    }),
  ),
  context: Schema.optionalKey(
    ContextSchema.annotate({ description: 'The context of the comment.' }),
  ),
  doNotStore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Do not store the comment or context sent in this request. By default, the service may store comments/context for debugging purposes.',
    }),
  ),
  dropUnsupportedAttributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If specified, any requested attribute that is requested but not supported for the language detected will be dropped from the returned scores instead of returning an error.',
    }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Specifying multiple languages means the text contains multiple lanugages. Both ISO and BCP-47 language codes are accepted. The server returns an error if no language was specified and language detection fails. The server also returns an error if the languages (either specified by the caller, or auto-detected) are not *all* supported by the service.',
    }),
  ),
  requestedAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, AttributeParametersSchema).annotate({
      description:
        'Specification of requested attributes. The AttributeParameters serve as configuration for each associated attribute. The map keys are attribute names. The available attributes may be different on each RFE installation, and can be seen by calling ListAttributes (see above). For the prod installation, known as Perspective API, see https://developers.perspectiveapi.com/s/about-the-api-model-cards.',
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
    }),
  ),
  spanAnnotations: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'An advisory parameter that will return span annotations if the model is capable of providing scores with sub-comment resolution. This will likely increase the size of the returned message.',
    }),
  ),
}).annotate({ description: 'The comment analysis request message. Next ID: 11' })

export type AnalyzeCommentRequest = Schema.Schema.Type<typeof AnalyzeCommentRequestSchema>

export const ScoreSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'SCORE_TYPE_UNSPECIFIED',
      'PROBABILITY',
      'STD_DEV_SCORE',
      'PERCENTILE',
      'RAW',
    ]).annotate({ description: 'The type of the above value.' }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score value. Semantics described by type below.' }),
  ),
}).annotate({ description: 'Analysis scores are described by a value and a ScoreType.' })

export type Score = Schema.Schema.Type<typeof ScoreSchema>

export const SpanScoreSchema = Schema.Struct({
  begin: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '"begin" and "end" describe the span of the original text that the attribute score applies to. The values are the UTF-16 codepoint range. "end" is exclusive. For example, with the text "Hi there", the begin/end pair (0,2) describes the text "Hi". If "begin" and "end" are unset, the score applies to the full text.',
    }),
  ),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  score: Schema.optionalKey(ScoreSchema.annotate({ description: 'The score value.' })),
}).annotate({ description: 'This is a single score for a given span of text.' })

export type SpanScore = Schema.Schema.Type<typeof SpanScoreSchema>

export const AttributeScoresSchema = Schema.Struct({
  spanScores: Schema.optionalKey(
    Schema.Array(SpanScoreSchema).annotate({ description: 'Per-span scores.' }),
  ),
  summaryScore: Schema.optionalKey(
    ScoreSchema.annotate({ description: 'Overall score for comment as a whole.' }),
  ),
}).annotate({
  description:
    'This holds score values for a single attribute. It contains both per-span scores as well as an overall summary score..',
})

export type AttributeScores = Schema.Schema.Type<typeof AttributeScoresSchema>

export const AnalyzeCommentResponseSchema = Schema.Struct({
  attributeScores: Schema.optionalKey(
    Schema.Record(Schema.String, AttributeScoresSchema).annotate({
      description:
        'Scores for the requested attributes. The map keys are attribute names (same as the requested_attribute field in AnalyzeCommentRequest, for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc).',
    }),
  ),
  clientToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Same token from the original AnalyzeCommentRequest.' }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Contains the languages detected from the text content, sorted in order of likelihood.',
    }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The language(s) used by CommentAnalyzer service to choose which Model to use when analyzing the comment. Might better be called "effective_languages". The logic used to make the choice is as follows: if !Request.languages.empty() effective_languages = Request.languages else effective_languages = detected_languages[0]',
    }),
  ),
}).annotate({ description: 'The comment analysis response message.' })

export type AnalyzeCommentResponse = Schema.Schema.Type<typeof AnalyzeCommentResponseSchema>

export const SuggestCommentScoreRequestSchema = Schema.Struct({
  attributeScores: Schema.optionalKey(
    Schema.Record(Schema.String, AttributeScoresSchema).annotate({
      description:
        'Attribute scores for the comment. The map keys are attribute names, same as the requested_attribute field in AnalyzeCommentRequest (for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc.). This field has the same type as the `attribute_scores` field in AnalyzeCommentResponse. To specify an overall attribute score for the entire comment as a whole, use the `summary_score` field of the mapped AttributeScores object. To specify scores on specific subparts of the comment, use the `span_scores` field. All SpanScore objects must have begin and end fields set. All Score objects must be explicitly set (for binary classification, use the score values 0 and 1). If Score objects don\'t include a ScoreType, `PROBABILITY` is assumed. `attribute_scores` must not be empty. The mapped AttributeScores objects also must not be empty. An `INVALID_ARGUMENT` error is returned for all malformed requests.',
    }),
  ),
  clientToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Opaque token that is echoed from the request to the response.',
    }),
  ),
  comment: Schema.optionalKey(
    TextEntrySchema.annotate({ description: 'The comment being scored.' }),
  ),
  communityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional identifier associating this comment score suggestion with a particular sub-community. Different communities may have different norms and rules. Specifying this value enables training community-specific models.',
    }),
  ),
  context: Schema.optionalKey(
    ContextSchema.annotate({ description: 'The context of the comment.' }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Both ISO and BCP-47 language codes are accepted.',
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
    }),
  ),
}).annotate({ description: 'The comment score suggestion request message.' })

export type SuggestCommentScoreRequest = Schema.Schema.Type<typeof SuggestCommentScoreRequestSchema>

export const SuggestCommentScoreResponseSchema = Schema.Struct({
  clientToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Same token from the original SuggestCommentScoreRequest.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of languages detected from the comment text.',
    }),
  ),
  requestedLanguages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of languages provided in the request.',
    }),
  ),
}).annotate({ description: 'The comment score suggestion response message.' })

export type SuggestCommentScoreResponse = Schema.Schema.Type<
  typeof SuggestCommentScoreResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyzeCommentRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyzeCommentResponseSchema),
})

export const postV1alpha1CommentsSuggestscoreHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SuggestCommentScoreRequestSchema),
  response: Schema.toStandardSchemaV1(SuggestCommentScoreResponseSchema),
})
