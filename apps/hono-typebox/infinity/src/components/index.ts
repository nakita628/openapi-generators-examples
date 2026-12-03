import { Type, type Static } from 'typebox'

export const EmbeddingEncodingFormatSchema = Type.Union([
  Type.Literal('float'),
  Type.Literal('base64'),
])

export type EmbeddingEncodingFormat = Static<typeof EmbeddingEncodingFormatSchema>

export const AudioEmbeddingInputSchema = Type.Object(
  {
    input: Type.Union([
      Type.Array(
        Type.Union([
          Type.String({
            pattern:
              "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
            examples: [
              'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
            ],
          }),
          Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
        ]),
        { minItems: 1, maxItems: 32 },
      ),
      Type.String({
        pattern:
          "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
        examples: [
          'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
        ],
      }),
      Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
    ]),
    model: Type.Optional(Type.String({ default: 'default/not-specified' })),
    encoding_format: Type.Optional(
      Type.Intersect([EmbeddingEncodingFormatSchema], { default: 'float' }),
    ),
    user: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { description: 'LEGACY, DO NO LONGER UPDATE' },
)

export type AudioEmbeddingInput = Static<typeof AudioEmbeddingInputSchema>

export const ClassifyInputSchema = Type.Object({
  input: Type.Array(Type.String({ maxLength: 122880 }), { minItems: 1, maxItems: 2048 }),
  model: Type.Optional(Type.String({ default: 'default/not-specified' })),
  raw_scores: Type.Optional(Type.Boolean({ default: false })),
})

export type ClassifyInput = Static<typeof ClassifyInputSchema>

export const ClassifyObjectSchema = Type.Object({ score: Type.Number(), label: Type.String() })

export type ClassifyObject = Static<typeof ClassifyObjectSchema>

export const UsageSchema = Type.Object({
  prompt_tokens: Type.Integer(),
  total_tokens: Type.Integer(),
})

export type Usage = Static<typeof UsageSchema>

export const ClassifyResultSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('classify', { default: 'classify' })),
    data: Type.Array(Type.Array(ClassifyObjectSchema)),
    model: Type.String(),
    usage: UsageSchema,
    id: Type.Optional(Type.String()),
    created: Type.Optional(Type.Integer()),
  },
  { description: 'Result of classification.' },
)

export type ClassifyResult = Static<typeof ClassifyResultSchema>

export const ValidationErrorSchema = Type.Object({
  loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
  msg: Type.String(),
  type: Type.String(),
})

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object({
  detail: Type.Optional(Type.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const ImageEmbeddingInputSchema = Type.Object(
  {
    input: Type.Union([
      Type.Array(
        Type.Union([
          Type.String({
            pattern:
              "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
            examples: [
              'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
            ],
          }),
          Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
        ]),
        { minItems: 1, maxItems: 32 },
      ),
      Type.String({
        pattern:
          "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
        examples: [
          'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
        ],
      }),
      Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
    ]),
    model: Type.Optional(Type.String({ default: 'default/not-specified' })),
    encoding_format: Type.Optional(
      Type.Intersect([EmbeddingEncodingFormatSchema], { default: 'float' }),
    ),
    user: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { description: 'LEGACY, DO NO LONGER UPDATE' },
)

export type ImageEmbeddingInput = Static<typeof ImageEmbeddingInputSchema>

export const ModelInfoSchema = Type.Object({
  id: Type.String(),
  stats: Type.Object({}),
  object: Type.Optional(Type.Literal('model', { default: 'model' })),
  owned_by: Type.Optional(Type.Literal('infinity', { default: 'infinity' })),
  created: Type.Optional(Type.Integer()),
  backend: Type.Optional(Type.String({ default: '' })),
  capabilities: Type.Optional(Type.Array(Type.String(), { uniqueItems: true, default: [] })),
})

export type ModelInfo = Static<typeof ModelInfoSchema>

export const OpenAIEmbeddingInputTextSchema = Type.Object(
  {
    model: Type.Optional(Type.String({ default: 'default/not-specified' })),
    encoding_format: Type.Optional(
      Type.Intersect([EmbeddingEncodingFormatSchema], { default: 'float' }),
    ),
    user: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dimensions: Type.Optional(Type.Integer({ default: 0 })),
    input: Type.Union([
      Type.Array(Type.String({ maxLength: 122880 }), { minItems: 1, maxItems: 2048 }),
      Type.String({ maxLength: 122880 }),
    ]),
    modality: Type.Optional(Type.Literal('text', { default: 'text' })),
  },
  { description: 'helper' },
)

export type OpenAIEmbeddingInputText = Static<typeof OpenAIEmbeddingInputTextSchema>

export const OpenAIEmbeddingInputAudioSchema = Type.Object({
  model: Type.Optional(Type.String({ default: 'default/not-specified' })),
  encoding_format: Type.Optional(
    Type.Intersect([EmbeddingEncodingFormatSchema], { default: 'float' }),
  ),
  user: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  dimensions: Type.Optional(Type.Integer({ default: 0 })),
  input: Type.Union([
    Type.Array(
      Type.Union([
        Type.String({
          pattern:
            "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
      ]),
      { minItems: 1, maxItems: 32 },
    ),
    Type.String({
      pattern:
        "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
      examples: [
        'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
      ],
    }),
    Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
  ]),
  modality: Type.Optional(Type.Literal('audio', { default: 'audio' })),
})

export type OpenAIEmbeddingInputAudio = Static<typeof OpenAIEmbeddingInputAudioSchema>

export const OpenAIEmbeddingInputImageSchema = Type.Object({
  model: Type.Optional(Type.String({ default: 'default/not-specified' })),
  encoding_format: Type.Optional(
    Type.Intersect([EmbeddingEncodingFormatSchema], { default: 'float' }),
  ),
  user: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  dimensions: Type.Optional(Type.Integer({ default: 0 })),
  input: Type.Union([
    Type.Array(
      Type.Union([
        Type.String({
          pattern:
            "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
      ]),
      { minItems: 1, maxItems: 32 },
    ),
    Type.String({
      pattern:
        "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
      examples: [
        'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
      ],
    }),
    Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
  ]),
  modality: Type.Optional(Type.Literal('image', { default: 'image' })),
})

export type OpenAIEmbeddingInputImage = Static<typeof OpenAIEmbeddingInputImageSchema>

export const MultiModalOpenAIEmbeddingSchema = Type.Union([
  OpenAIEmbeddingInputTextSchema,
  OpenAIEmbeddingInputAudioSchema,
  OpenAIEmbeddingInputImageSchema,
])

export type MultiModalOpenAIEmbedding = Static<typeof MultiModalOpenAIEmbeddingSchema>

export const EmbeddingObjectSchema = Type.Object({
  object: Type.Optional(Type.Literal('embedding', { default: 'embedding' })),
  embedding: Type.Union([
    Type.Array(Type.Number()),
    Type.String(),
    Type.Array(Type.Array(Type.Number())),
  ]),
  index: Type.Integer(),
})

export type EmbeddingObject = Static<typeof EmbeddingObjectSchema>

export const OpenAIEmbeddingResultSchema = Type.Object({
  object: Type.Optional(Type.Literal('list', { default: 'list' })),
  data: Type.Array(EmbeddingObjectSchema),
  model: Type.String(),
  usage: UsageSchema,
  id: Type.Optional(Type.String()),
  created: Type.Optional(Type.Integer()),
})

export type OpenAIEmbeddingResult = Static<typeof OpenAIEmbeddingResultSchema>

export const OpenAIModelInfoSchema = Type.Object({
  data: Type.Array(ModelInfoSchema),
  object: Type.Optional(Type.String({ default: 'list' })),
})

export type OpenAIModelInfo = Static<typeof OpenAIModelInfoSchema>

export const ReRankObjectSchema = Type.Object({
  relevance_score: Type.Number(),
  index: Type.Integer(),
  document: Type.Optional(Type.Union([Type.String(), Type.Null()])),
})

export type ReRankObject = Static<typeof ReRankObjectSchema>

export const ReRankResultSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('rerank', { default: 'rerank' })),
    results: Type.Array(ReRankObjectSchema),
    model: Type.String(),
    usage: UsageSchema,
    id: Type.Optional(Type.String()),
    created: Type.Optional(Type.Integer()),
  },
  { description: 'Following the Cohere protocol for Rerankers.' },
)

export type ReRankResult = Static<typeof ReRankResultSchema>

export const RerankInputSchema = Type.Object(
  {
    query: Type.String({ maxLength: 122880 }),
    documents: Type.Array(Type.String({ maxLength: 122880 }), { minItems: 1, maxItems: 2048 }),
    return_documents: Type.Optional(Type.Boolean({ default: false })),
    raw_scores: Type.Optional(Type.Boolean({ default: false })),
    model: Type.Optional(Type.String({ default: 'default/not-specified' })),
    top_n: Type.Optional(Type.Union([Type.Integer({ exclusiveMinimum: 0 }), Type.Null()])),
  },
  { description: 'Input for reranking' },
)

export type RerankInput = Static<typeof RerankInputSchema>
