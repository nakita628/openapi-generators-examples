import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const TextEntrySchema = Type.Object(
  {
    text: Type.Optional(Type.String({ description: 'UTF-8 encoded text.' })),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TEXT_TYPE_UNSPECIFIED'), Type.Literal('PLAIN_TEXT'), Type.Literal('HTML')],
        { description: 'Type of the text field.' },
      ),
    ),
  },
  { ref: 'TextEntry', description: 'Represents a body of text.' },
)

export type TextEntry = Static<typeof TextEntrySchema>

export const ArticleAndParentCommentSchema = Type.Object(
  { article: Type.Optional(TextEntrySchema), parentComment: Type.Optional(TextEntrySchema) },
  {
    ref: 'ArticleAndParentComment',
    description:
      'A type of context specific to a comment left on a single-threaded comment message board, where comments are either a top level comment or the child of a top level comment.',
  },
)

export type ArticleAndParentComment = Static<typeof ArticleAndParentCommentSchema>

export const ContextSchema = Type.Object(
  {
    articleAndParentComment: Type.Optional(ArticleAndParentCommentSchema),
    entries: Type.Optional(
      Type.Array(TextEntrySchema, {
        description: 'A list of messages. For example, a linear comments section or forum thread.',
      }),
    ),
  },
  {
    ref: 'Context',
    description:
      'Context is typically something that a Comment is referencing or replying to (such as an article, or previous comment). Note: Populate only ONE OF the following fields. The oneof syntax cannot be used because that would require nesting entries inside another message and breaking backwards compatibility. The server will return an error if more than one of the following fields is present.',
  },
)

export type Context = Static<typeof ContextSchema>

export const AttributeParametersSchema = Type.Object(
  {
    scoreThreshold: Type.Optional(
      Type.Number({
        description:
          "Don't return scores for this attribute that are below this threshold. If unset, a default threshold will be applied. A FloatValue wrapper is used to distinguish between 0 vs. default/unset.",
      }),
    ),
    scoreType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCORE_TYPE_UNSPECIFIED'),
          Type.Literal('PROBABILITY'),
          Type.Literal('STD_DEV_SCORE'),
          Type.Literal('PERCENTILE'),
          Type.Literal('RAW'),
        ],
        { description: 'What type of scores to return. If unset, defaults to probability scores.' },
      ),
    ),
  },
  { ref: 'AttributeParameters', description: 'Configurable parameters for attribute scoring.' },
)

export type AttributeParameters = Static<typeof AttributeParametersSchema>

export const AnalyzeCommentRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.String({ description: 'Opaque token that is echoed from the request to the response.' }),
    ),
    comment: Type.Optional(TextEntrySchema),
    communityId: Type.Optional(
      Type.String({
        description:
          "Optional identifier associating this AnalyzeCommentRequest with a particular client's community. Different communities may have different norms and rules. Specifying this value enables us to explore building community-specific models for clients.",
      }),
    ),
    context: Type.Optional(ContextSchema),
    doNotStore: Type.Optional(
      Type.Boolean({
        description:
          'Do not store the comment or context sent in this request. By default, the service may store comments/context for debugging purposes.',
      }),
    ),
    dropUnsupportedAttributes: Type.Optional(
      Type.Boolean({
        description:
          'If specified, any requested attribute that is requested but not supported for the language detected will be dropped from the returned scores instead of returning an error.',
      }),
    ),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Specifying multiple languages means the text contains multiple lanugages. Both ISO and BCP-47 language codes are accepted. The server returns an error if no language was specified and language detection fails. The server also returns an error if the languages (either specified by the caller, or auto-detected) are not *all* supported by the service.',
      }),
    ),
    requestedAttributes: Type.Optional(
      Type.Record(Type.String(), AttributeParametersSchema, {
        description:
          'Specification of requested attributes. The AttributeParameters serve as configuration for each associated attribute. The map keys are attribute names. The available attributes may be different on each RFE installation, and can be seen by calling ListAttributes (see above). For the prod installation, known as Perspective API, see https://developers.perspectiveapi.com/s/about-the-api-model-cards.',
      }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description:
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
      }),
    ),
    spanAnnotations: Type.Optional(
      Type.Boolean({
        description:
          'An advisory parameter that will return span annotations if the model is capable of providing scores with sub-comment resolution. This will likely increase the size of the returned message.',
      }),
    ),
  },
  {
    ref: 'AnalyzeCommentRequest',
    description: 'The comment analysis request message. Next ID: 11',
  },
)

export type AnalyzeCommentRequest = Static<typeof AnalyzeCommentRequestSchema>

export const ScoreSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCORE_TYPE_UNSPECIFIED'),
          Type.Literal('PROBABILITY'),
          Type.Literal('STD_DEV_SCORE'),
          Type.Literal('PERCENTILE'),
          Type.Literal('RAW'),
        ],
        { description: 'The type of the above value.' },
      ),
    ),
    value: Type.Optional(
      Type.Number({ description: 'Score value. Semantics described by type below.' }),
    ),
  },
  { ref: 'Score', description: 'Analysis scores are described by a value and a ScoreType.' },
)

export type Score = Static<typeof ScoreSchema>

export const SpanScoreSchema = Type.Object(
  {
    begin: Type.Optional(
      Type.Integer({
        description:
          '"begin" and "end" describe the span of the original text that the attribute score applies to. The values are the UTF-16 codepoint range. "end" is exclusive. For example, with the text "Hi there", the begin/end pair (0,2) describes the text "Hi". If "begin" and "end" are unset, the score applies to the full text.',
      }),
    ),
    end: Type.Optional(Type.Integer()),
    score: Type.Optional(ScoreSchema),
  },
  { ref: 'SpanScore', description: 'This is a single score for a given span of text.' },
)

export type SpanScore = Static<typeof SpanScoreSchema>

export const AttributeScoresSchema = Type.Object(
  {
    spanScores: Type.Optional(Type.Array(SpanScoreSchema, { description: 'Per-span scores.' })),
    summaryScore: Type.Optional(ScoreSchema),
  },
  {
    ref: 'AttributeScores',
    description:
      'This holds score values for a single attribute. It contains both per-span scores as well as an overall summary score..',
  },
)

export type AttributeScores = Static<typeof AttributeScoresSchema>

export const AnalyzeCommentResponseSchema = Type.Object(
  {
    attributeScores: Type.Optional(
      Type.Record(Type.String(), AttributeScoresSchema, {
        description:
          'Scores for the requested attributes. The map keys are attribute names (same as the requested_attribute field in AnalyzeCommentRequest, for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc).',
      }),
    ),
    clientToken: Type.Optional(
      Type.String({ description: 'Same token from the original AnalyzeCommentRequest.' }),
    ),
    detectedLanguages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Contains the languages detected from the text content, sorted in order of likelihood.',
      }),
    ),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The language(s) used by CommentAnalyzer service to choose which Model to use when analyzing the comment. Might better be called "effective_languages". The logic used to make the choice is as follows: if !Request.languages.empty() effective_languages = Request.languages else effective_languages = detected_languages[0]',
      }),
    ),
  },
  { ref: 'AnalyzeCommentResponse', description: 'The comment analysis response message.' },
)

export type AnalyzeCommentResponse = Static<typeof AnalyzeCommentResponseSchema>

export const SuggestCommentScoreRequestSchema = Type.Object(
  {
    attributeScores: Type.Optional(
      Type.Record(Type.String(), AttributeScoresSchema, {
        description:
          'Attribute scores for the comment. The map keys are attribute names, same as the requested_attribute field in AnalyzeCommentRequest (for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc.). This field has the same type as the `attribute_scores` field in AnalyzeCommentResponse. To specify an overall attribute score for the entire comment as a whole, use the `summary_score` field of the mapped AttributeScores object. To specify scores on specific subparts of the comment, use the `span_scores` field. All SpanScore objects must have begin and end fields set. All Score objects must be explicitly set (for binary classification, use the score values 0 and 1). If Score objects don\'t include a ScoreType, `PROBABILITY` is assumed. `attribute_scores` must not be empty. The mapped AttributeScores objects also must not be empty. An `INVALID_ARGUMENT` error is returned for all malformed requests.',
      }),
    ),
    clientToken: Type.Optional(
      Type.String({ description: 'Opaque token that is echoed from the request to the response.' }),
    ),
    comment: Type.Optional(TextEntrySchema),
    communityId: Type.Optional(
      Type.String({
        description:
          'Optional identifier associating this comment score suggestion with a particular sub-community. Different communities may have different norms and rules. Specifying this value enables training community-specific models.',
      }),
    ),
    context: Type.Optional(ContextSchema),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Both ISO and BCP-47 language codes are accepted.',
      }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description:
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
      }),
    ),
  },
  {
    ref: 'SuggestCommentScoreRequest',
    description: 'The comment score suggestion request message.',
  },
)

export type SuggestCommentScoreRequest = Static<typeof SuggestCommentScoreRequestSchema>

export const SuggestCommentScoreResponseSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.String({ description: 'Same token from the original SuggestCommentScoreRequest.' }),
    ),
    detectedLanguages: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of languages detected from the comment text.',
      }),
    ),
    requestedLanguages: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of languages provided in the request.' }),
    ),
  },
  {
    ref: 'SuggestCommentScoreResponse',
    description: 'The comment score suggestion response message.',
  },
)

export type SuggestCommentScoreResponse = Static<typeof SuggestCommentScoreResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
