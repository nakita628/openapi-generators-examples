import { t } from 'elysia'

export const EmbeddingEncodingFormatSchema = t.UnionEnum(['float', 'base64'], {
  title: 'EmbeddingEncodingFormat',
  default: undefined,
})

export const AudioEmbeddingInputSchema = t.Object(
  {
    input: t.Union(
      [
        t.Array(
          t.Union([
            t.String({
              pattern:
                "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
              examples: [
                'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
              ],
            }),
            t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
          ]),
          { minItems: 1, maxItems: 32 },
        ),
        t.String({
          pattern:
            "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
      ],
      { title: 'Input' },
    ),
    model: t.Optional(t.String({ title: 'Model', default: 'default/not-specified' })),
    encoding_format: t.Optional(EmbeddingEncodingFormatSchema),
    user: t.Optional(t.Union([t.String(), t.Null()], { title: 'User' })),
  },
  { title: 'AudioEmbeddingInput', description: 'LEGACY, DO NO LONGER UPDATE' },
)

export const ClassifyInputSchema = t.Object(
  {
    input: t.Array(t.String({ maxLength: 122880 }), {
      minItems: 1,
      maxItems: 2048,
      title: 'Input',
    }),
    model: t.Optional(t.String({ title: 'Model', default: 'default/not-specified' })),
    raw_scores: t.Optional(t.Boolean({ title: 'Raw Scores', default: false })),
  },
  { title: 'ClassifyInput' },
)

export const ClassifyObjectSchema = t.Object(
  { score: t.Number({ title: 'Score' }), label: t.String({ title: 'Label' }) },
  { title: '_ClassifyObject' },
)

export const UsageSchema = t.Object(
  {
    prompt_tokens: t.Integer({ maximum: 9007199254740991, title: 'Prompt Tokens' }),
    total_tokens: t.Integer({ maximum: 9007199254740991, title: 'Total Tokens' }),
  },
  { title: '_Usage' },
)

export const ClassifyResultSchema = t.Object(
  {
    object: t.Optional(t.Literal('classify', { title: 'Object', default: 'classify' })),
    data: t.Array(t.Array(ClassifyObjectSchema), { title: 'Data' }),
    model: t.String({ title: 'Model' }),
    usage: UsageSchema,
    id: t.Optional(t.String({ title: 'Id' })),
    created: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Created' })),
  },
  { title: 'ClassifyResult', description: 'Result of classification.' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const ImageEmbeddingInputSchema = t.Object(
  {
    input: t.Union(
      [
        t.Array(
          t.Union([
            t.String({
              pattern:
                "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
              examples: [
                'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
              ],
            }),
            t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
          ]),
          { minItems: 1, maxItems: 32 },
        ),
        t.String({
          pattern:
            "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
      ],
      { title: 'Input' },
    ),
    model: t.Optional(t.String({ title: 'Model', default: 'default/not-specified' })),
    encoding_format: t.Optional(EmbeddingEncodingFormatSchema),
    user: t.Optional(t.Union([t.String(), t.Null()], { title: 'User' })),
  },
  { title: 'ImageEmbeddingInput', description: 'LEGACY, DO NO LONGER UPDATE' },
)

export const ModelInfoSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    stats: t.Object({}, { title: 'Stats' }),
    object: t.Optional(t.Literal('model', { title: 'Object', default: 'model' })),
    owned_by: t.Optional(t.Literal('infinity', { title: 'Owned By', default: 'infinity' })),
    created: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Created' })),
    backend: t.Optional(t.String({ title: 'Backend', default: '' })),
    capabilities: t.Optional(
      t.Array(t.String(), { uniqueItems: true, title: 'Capabilities', default: [] }),
    ),
  },
  { title: 'ModelInfo' },
)

export const OpenAIEmbeddingInputTextSchema = t.Object(
  {
    model: t.Optional(t.String({ title: 'Model', default: 'default/not-specified' })),
    encoding_format: t.Optional(EmbeddingEncodingFormatSchema),
    user: t.Optional(t.Union([t.String(), t.Null()], { title: 'User' })),
    dimensions: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Dimensions', default: 0 }),
    ),
    input: t.Union(
      [
        t.Array(t.String({ maxLength: 122880 }), { minItems: 1, maxItems: 2048 }),
        t.String({ maxLength: 122880 }),
      ],
      { title: 'Input' },
    ),
    modality: t.Optional(t.Literal('text', { title: 'Modality', default: 'text' })),
  },
  { title: '_OpenAIEmbeddingInput_Text', description: 'helper' },
)

export const OpenAIEmbeddingInputAudioSchema = t.Object(
  {
    model: t.Optional(t.String({ title: 'Model', default: 'default/not-specified' })),
    encoding_format: t.Optional(EmbeddingEncodingFormatSchema),
    user: t.Optional(t.Union([t.String(), t.Null()], { title: 'User' })),
    dimensions: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Dimensions', default: 0 }),
    ),
    input: t.Union(
      [
        t.Array(
          t.Union([
            t.String({
              pattern:
                "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
              examples: [
                'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
              ],
            }),
            t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
          ]),
          { minItems: 1, maxItems: 32 },
        ),
        t.String({
          pattern:
            "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
      ],
      { title: 'Input' },
    ),
    modality: t.Optional(t.Literal('audio', { title: 'Modality', default: 'audio' })),
  },
  { title: 'OpenAIEmbeddingInput_Audio' },
)

export const OpenAIEmbeddingInputImageSchema = t.Object(
  {
    model: t.Optional(t.String({ title: 'Model', default: 'default/not-specified' })),
    encoding_format: t.Optional(EmbeddingEncodingFormatSchema),
    user: t.Optional(t.Union([t.String(), t.Null()], { title: 'User' })),
    dimensions: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Dimensions', default: 0 }),
    ),
    input: t.Union(
      [
        t.Array(
          t.Union([
            t.String({
              pattern:
                "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
              examples: [
                'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
              ],
            }),
            t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
          ]),
          { minItems: 1, maxItems: 32 },
        ),
        t.String({
          pattern:
            "data:(?P<mimetype>[\\w]+\\/[\\w\\-\\+\\.]+)?(?:\\;name\\=(?P<name>[\\w\\.\\-%!*'~\\(\\)]+))?(?:\\;charset\\=(?P<charset>[\\w\\-\\+\\.]+))?(?P<base64>\\;base64)?,(?P<data>.*)",
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
      ],
      { title: 'Input' },
    ),
    modality: t.Optional(t.Literal('image', { title: 'Modality', default: 'image' })),
  },
  { title: 'OpenAIEmbeddingInput_Image' },
)

export const MultiModalOpenAIEmbeddingSchema = t.Union(
  [
    OpenAIEmbeddingInputTextSchema,
    OpenAIEmbeddingInputAudioSchema,
    OpenAIEmbeddingInputImageSchema,
  ],
  { title: 'MultiModalOpenAIEmbedding' },
)

export const EmbeddingObjectSchema = t.Object(
  {
    object: t.Optional(t.Literal('embedding', { title: 'Object', default: 'embedding' })),
    embedding: t.Union([t.Array(t.Number()), t.File(), t.Array(t.Array(t.Number()))], {
      title: 'Embedding',
    }),
    index: t.Integer({ maximum: 9007199254740991, title: 'Index' }),
  },
  { title: '_EmbeddingObject' },
)

export const OpenAIEmbeddingResultSchema = t.Object(
  {
    object: t.Optional(t.Literal('list', { title: 'Object', default: 'list' })),
    data: t.Array(EmbeddingObjectSchema, { title: 'Data' }),
    model: t.String({ title: 'Model' }),
    usage: UsageSchema,
    id: t.Optional(t.String({ title: 'Id' })),
    created: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Created' })),
  },
  { title: 'OpenAIEmbeddingResult' },
)

export const OpenAIModelInfoSchema = t.Object(
  {
    data: t.Array(ModelInfoSchema, { title: 'Data' }),
    object: t.Optional(t.String({ title: 'Object', default: 'list' })),
  },
  { title: 'OpenAIModelInfo' },
)

export const ReRankObjectSchema = t.Object(
  {
    relevance_score: t.Number({ title: 'Relevance Score' }),
    index: t.Integer({ maximum: 9007199254740991, title: 'Index' }),
    document: t.Optional(t.Union([t.String(), t.Null()], { title: 'Document' })),
  },
  { title: '_ReRankObject' },
)

export const ReRankResultSchema = t.Object(
  {
    object: t.Optional(t.Literal('rerank', { title: 'Object', default: 'rerank' })),
    results: t.Array(ReRankObjectSchema, { title: 'Results' }),
    model: t.String({ title: 'Model' }),
    usage: UsageSchema,
    id: t.Optional(t.String({ title: 'Id' })),
    created: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Created' })),
  },
  { title: 'ReRankResult', description: 'Following the Cohere protocol for Rerankers.' },
)

export const RerankInputSchema = t.Object(
  {
    query: t.String({ maxLength: 122880, title: 'Query' }),
    documents: t.Array(t.String({ maxLength: 122880 }), {
      minItems: 1,
      maxItems: 2048,
      title: 'Documents',
    }),
    return_documents: t.Optional(t.Boolean({ title: 'Return Documents', default: false })),
    raw_scores: t.Optional(t.Boolean({ title: 'Raw Scores', default: false })),
    model: t.Optional(t.String({ title: 'Model', default: 'default/not-specified' })),
    top_n: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Top N',
      }),
    ),
  },
  { title: 'RerankInput', description: 'Input for reranking' },
)
