import { t } from 'elysia'

export const TextEntrySchema = t.Object(
  {
    text: t.Optional(t.String({ description: 'UTF-8 encoded text.' })),
    type: t.Optional(
      t.UnionEnum(['TEXT_TYPE_UNSPECIFIED', 'PLAIN_TEXT', 'HTML'], {
        description: 'Type of the text field.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a body of text.' },
)

export const ArticleAndParentCommentSchema = t.Object(
  { article: t.Optional(TextEntrySchema), parentComment: t.Optional(TextEntrySchema) },
  {
    description:
      'A type of context specific to a comment left on a single-threaded comment message board, where comments are either a top level comment or the child of a top level comment.',
  },
)

export const ContextSchema = t.Object(
  {
    articleAndParentComment: t.Optional(ArticleAndParentCommentSchema),
    entries: t.Optional(
      t.Array(TextEntrySchema, {
        description: 'A list of messages. For example, a linear comments section or forum thread.',
      }),
    ),
  },
  {
    description:
      'Context is typically something that a Comment is referencing or replying to (such as an article, or previous comment). Note: Populate only ONE OF the following fields. The oneof syntax cannot be used because that would require nesting entries inside another message and breaking backwards compatibility. The server will return an error if more than one of the following fields is present.',
  },
)

export const AttributeParametersSchema = t.Object(
  {
    scoreThreshold: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Don't return scores for this attribute that are below this threshold. If unset, a default threshold will be applied. A FloatValue wrapper is used to distinguish between 0 vs. default/unset.",
      }),
    ),
    scoreType: t.Optional(
      t.UnionEnum(['SCORE_TYPE_UNSPECIFIED', 'PROBABILITY', 'STD_DEV_SCORE', 'PERCENTILE', 'RAW'], {
        description: 'What type of scores to return. If unset, defaults to probability scores.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configurable parameters for attribute scoring.' },
)

export const AnalyzeCommentRequestSchema = t.Object(
  {
    clientToken: t.Optional(
      t.String({ description: 'Opaque token that is echoed from the request to the response.' }),
    ),
    comment: t.Optional(TextEntrySchema),
    communityId: t.Optional(
      t.String({
        description:
          "Optional identifier associating this AnalyzeCommentRequest with a particular client's community. Different communities may have different norms and rules. Specifying this value enables us to explore building community-specific models for clients.",
      }),
    ),
    context: t.Optional(ContextSchema),
    doNotStore: t.Optional(
      t.Boolean({
        description:
          'Do not store the comment or context sent in this request. By default, the service may store comments/context for debugging purposes.',
      }),
    ),
    dropUnsupportedAttributes: t.Optional(
      t.Boolean({
        description:
          'If specified, any requested attribute that is requested but not supported for the language detected will be dropped from the returned scores instead of returning an error.',
      }),
    ),
    languages: t.Optional(
      t.Array(t.String(), {
        description:
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Specifying multiple languages means the text contains multiple lanugages. Both ISO and BCP-47 language codes are accepted. The server returns an error if no language was specified and language detection fails. The server also returns an error if the languages (either specified by the caller, or auto-detected) are not *all* supported by the service.',
      }),
    ),
    requestedAttributes: t.Optional(
      t.Record(t.String(), AttributeParametersSchema, {
        description:
          'Specification of requested attributes. The AttributeParameters serve as configuration for each associated attribute. The map keys are attribute names. The available attributes may be different on each RFE installation, and can be seen by calling ListAttributes (see above). For the prod installation, known as Perspective API, see https://developers.perspectiveapi.com/s/about-the-api-model-cards.',
      }),
    ),
    sessionId: t.Optional(
      t.String({
        description:
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
      }),
    ),
    spanAnnotations: t.Optional(
      t.Boolean({
        description:
          'An advisory parameter that will return span annotations if the model is capable of providing scores with sub-comment resolution. This will likely increase the size of the returned message.',
      }),
    ),
  },
  { description: 'The comment analysis request message. Next ID: 11' },
)

export const ScoreSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['SCORE_TYPE_UNSPECIFIED', 'PROBABILITY', 'STD_DEV_SCORE', 'PERCENTILE', 'RAW'], {
        description: 'The type of the above value.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.Number({ format: 'float', description: 'Score value. Semantics described by type below.' }),
    ),
  },
  { description: 'Analysis scores are described by a value and a ScoreType.' },
)

export const SpanScoreSchema = t.Object(
  {
    begin: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '"begin" and "end" describe the span of the original text that the attribute score applies to. The values are the UTF-16 codepoint range. "end" is exclusive. For example, with the text "Hi there", the begin/end pair (0,2) describes the text "Hi". If "begin" and "end" are unset, the score applies to the full text.',
      }),
    ),
    end: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    score: t.Optional(ScoreSchema),
  },
  { description: 'This is a single score for a given span of text.' },
)

export const AttributeScoresSchema = t.Object(
  {
    spanScores: t.Optional(t.Array(SpanScoreSchema, { description: 'Per-span scores.' })),
    summaryScore: t.Optional(ScoreSchema),
  },
  {
    description:
      'This holds score values for a single attribute. It contains both per-span scores as well as an overall summary score..',
  },
)

export const AnalyzeCommentResponseSchema = t.Object(
  {
    attributeScores: t.Optional(
      t.Record(t.String(), AttributeScoresSchema, {
        description:
          'Scores for the requested attributes. The map keys are attribute names (same as the requested_attribute field in AnalyzeCommentRequest, for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc).',
      }),
    ),
    clientToken: t.Optional(
      t.String({ description: 'Same token from the original AnalyzeCommentRequest.' }),
    ),
    detectedLanguages: t.Optional(
      t.Array(t.String(), {
        description:
          'Contains the languages detected from the text content, sorted in order of likelihood.',
      }),
    ),
    languages: t.Optional(
      t.Array(t.String(), {
        description:
          'The language(s) used by CommentAnalyzer service to choose which Model to use when analyzing the comment. Might better be called "effective_languages". The logic used to make the choice is as follows: if !Request.languages.empty() effective_languages = Request.languages else effective_languages = detected_languages[0]',
      }),
    ),
  },
  { description: 'The comment analysis response message.' },
)

export const SuggestCommentScoreRequestSchema = t.Object(
  {
    attributeScores: t.Optional(
      t.Record(t.String(), AttributeScoresSchema, {
        description:
          'Attribute scores for the comment. The map keys are attribute names, same as the requested_attribute field in AnalyzeCommentRequest (for example "ATTACK_ON_AUTHOR", "INFLAMMATORY", etc.). This field has the same type as the `attribute_scores` field in AnalyzeCommentResponse. To specify an overall attribute score for the entire comment as a whole, use the `summary_score` field of the mapped AttributeScores object. To specify scores on specific subparts of the comment, use the `span_scores` field. All SpanScore objects must have begin and end fields set. All Score objects must be explicitly set (for binary classification, use the score values 0 and 1). If Score objects don\'t include a ScoreType, `PROBABILITY` is assumed. `attribute_scores` must not be empty. The mapped AttributeScores objects also must not be empty. An `INVALID_ARGUMENT` error is returned for all malformed requests.',
      }),
    ),
    clientToken: t.Optional(
      t.String({ description: 'Opaque token that is echoed from the request to the response.' }),
    ),
    comment: t.Optional(TextEntrySchema),
    communityId: t.Optional(
      t.String({
        description:
          'Optional identifier associating this comment score suggestion with a particular sub-community. Different communities may have different norms and rules. Specifying this value enables training community-specific models.',
      }),
    ),
    context: t.Optional(ContextSchema),
    languages: t.Optional(
      t.Array(t.String(), {
        description:
          'The language(s) of the comment and context. If none are specified, we attempt to automatically detect the language. Both ISO and BCP-47 language codes are accepted.',
      }),
    ),
    sessionId: t.Optional(
      t.String({
        description:
          'Session ID. Used to join related RPCs into a single session. For example, an interactive tool that calls both the AnalyzeComment and SuggestCommentScore RPCs should set all invocations of both RPCs to the same Session ID, typically a random 64-bit integer.',
      }),
    ),
  },
  { description: 'The comment score suggestion request message.' },
)

export const SuggestCommentScoreResponseSchema = t.Object(
  {
    clientToken: t.Optional(
      t.String({ description: 'Same token from the original SuggestCommentScoreRequest.' }),
    ),
    detectedLanguages: t.Optional(
      t.Array(t.String(), { description: 'The list of languages detected from the comment text.' }),
    ),
    requestedLanguages: t.Optional(
      t.Array(t.String(), { description: 'The list of languages provided in the request.' }),
    ),
  },
  { description: 'The comment score suggestion response message.' },
)
