import { Type, type Static } from 'typebox'

export const ClassifierModelSchema = Type.Object(
  {
    id2label: Type.Record(Type.String(), Type.String(), { examples: [{ '0': 'LABEL' }] }),
    label2id: Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
      examples: [{ LABEL: 0 }],
    }),
  },
  { ref: 'ClassifierModel' },
)

export type ClassifierModel = Static<typeof ClassifierModelSchema>

export const InputIdsSchema = Type.Union(
  [
    Type.Array(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    Type.Array(Type.Array(Type.Integer({ minimum: 0, maximum: 2147483647 }))),
  ],
  { ref: 'InputIds' },
)

export type InputIds = Static<typeof InputIdsSchema>

export const DecodeRequestSchema = Type.Object(
  {
    ids: InputIdsSchema,
    skip_special_tokens: Type.Optional(Type.Boolean({ examples: ['true'], default: true })),
  },
  { ref: 'DecodeRequest' },
)

export type DecodeRequest = Static<typeof DecodeRequestSchema>

export const DecodeResponseSchema = Type.Array(Type.String(), {
  ref: 'DecodeResponse',
  examples: [['test']],
})

export type DecodeResponse = Static<typeof DecodeResponseSchema>

export const InputTypeSchema = Type.Union(
  [Type.String(), Type.Array(Type.Integer({ minimum: 0, maximum: 2147483647 }))],
  { ref: 'InputType' },
)

export type InputType = Static<typeof InputTypeSchema>

export const InputSchema = Type.Union([InputTypeSchema, Type.Array(InputTypeSchema)], {
  ref: 'Input',
})

export type Input = Static<typeof InputSchema>

export const TruncationDirectionSchema = Type.Union([Type.Literal('Left'), Type.Literal('Right')], {
  ref: 'TruncationDirection',
})

export type TruncationDirection = Static<typeof TruncationDirectionSchema>

export const EmbedAllRequestSchema = Type.Object(
  {
    inputs: InputSchema,
    prompt_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
          examples: ['null'],
          default: 'null',
        }),
        Type.Null(),
      ]),
    ),
    truncate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
          examples: ['false'],
        }),
        Type.Null(),
      ]),
    ),
    truncation_direction: Type.Optional(
      Type.Intersect([TruncationDirectionSchema], { default: 'right' }),
    ),
  },
  { ref: 'EmbedAllRequest' },
)

export type EmbedAllRequest = Static<typeof EmbedAllRequestSchema>

export const EmbedAllResponseSchema = Type.Array(
  Type.Array(
    Type.Array(Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
  { ref: 'EmbedAllResponse', examples: [[[[0, 1, 2]]]] },
)

export type EmbedAllResponse = Static<typeof EmbedAllResponseSchema>

export const EmbedRequestSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of dimensions that the output embeddings should have. If not set, the original\nshape of the representation will be returned instead.',
          examples: ['null'],
        }),
        Type.Null(),
      ]),
    ),
    inputs: InputSchema,
    normalize: Type.Optional(Type.Boolean({ examples: ['true'], default: true })),
    prompt_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
          examples: ['null'],
          default: 'null',
        }),
        Type.Null(),
      ]),
    ),
    truncate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
          examples: ['false'],
        }),
        Type.Null(),
      ]),
    ),
    truncation_direction: Type.Optional(
      Type.Intersect([TruncationDirectionSchema], { default: 'right' }),
    ),
  },
  { ref: 'EmbedRequest' },
)

export type EmbedRequest = Static<typeof EmbedRequestSchema>

export const EmbedResponseSchema = Type.Array(
  Type.Array(Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  { ref: 'EmbedResponse', examples: [[[0, 1, 2]]] },
)

export type EmbedResponse = Static<typeof EmbedResponseSchema>

export const EmbedSparseRequestSchema = Type.Object(
  {
    inputs: InputSchema,
    prompt_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
          examples: ['null'],
          default: 'null',
        }),
        Type.Null(),
      ]),
    ),
    truncate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
          examples: ['false'],
        }),
        Type.Null(),
      ]),
    ),
    truncation_direction: Type.Optional(
      Type.Intersect([TruncationDirectionSchema], { default: 'right' }),
    ),
  },
  { ref: 'EmbedSparseRequest' },
)

export type EmbedSparseRequest = Static<typeof EmbedSparseRequestSchema>

export const SparseValueSchema = Type.Object(
  {
    index: Type.Integer({ minimum: 0 }),
    value: Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  },
  { ref: 'SparseValue' },
)

export type SparseValue = Static<typeof SparseValueSchema>

export const EmbedSparseResponseSchema = Type.Array(Type.Array(SparseValueSchema), {
  ref: 'EmbedSparseResponse',
})

export type EmbedSparseResponse = Static<typeof EmbedSparseResponseSchema>

export const EmbeddingSchema = Type.Union(
  [
    Type.Array(Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
    Type.String(),
  ],
  { ref: 'Embedding' },
)

export type Embedding = Static<typeof EmbeddingSchema>

export const EmbeddingModelSchema = Type.Object(
  { pooling: Type.String({ examples: ['cls'] }) },
  { ref: 'EmbeddingModel' },
)

export type EmbeddingModel = Static<typeof EmbeddingModelSchema>

export const EncodingFormatSchema = Type.Union([Type.Literal('float'), Type.Literal('base64')], {
  ref: 'EncodingFormat',
})

export type EncodingFormat = Static<typeof EncodingFormatSchema>

export const ErrorTypeSchema = Type.Union(
  [
    Type.Literal('Unhealthy'),
    Type.Literal('Backend'),
    Type.Literal('Overloaded'),
    Type.Literal('Validation'),
    Type.Literal('Tokenizer'),
    Type.Literal('Empty'),
  ],
  { ref: 'ErrorType' },
)

export type ErrorType = Static<typeof ErrorTypeSchema>

export const ErrorResponseSchema = Type.Object(
  { error: Type.String(), error_type: ErrorTypeSchema },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ModelTypeSchema = Type.Union(
  [
    Type.Object({ classifier: ClassifierModelSchema }),
    Type.Object({ embedding: EmbeddingModelSchema }),
    Type.Object({ reranker: ClassifierModelSchema }),
  ],
  { ref: 'ModelType' },
)

export type ModelType = Static<typeof ModelTypeSchema>

export const InfoSchema = Type.Object(
  {
    auto_truncate: Type.Boolean(),
    docker_label: Type.Optional(Type.Union([Type.String({ examples: ['null'] }), Type.Null()])),
    max_batch_requests: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, examples: ['null'] }), Type.Null()]),
    ),
    max_batch_tokens: Type.Integer({ minimum: 0, examples: ['2048'] }),
    max_client_batch_size: Type.Integer({ minimum: 0, examples: ['32'] }),
    max_concurrent_requests: Type.Integer({
      minimum: 0,
      description: 'Router Parameters',
      examples: ['128'],
    }),
    max_input_length: Type.Integer({ minimum: 0, examples: ['512'] }),
    model_dtype: Type.String({ examples: ['float16'] }),
    model_id: Type.String({ description: 'Model info', examples: ['thenlper/gte-base'] }),
    model_sha: Type.Optional(
      Type.Union([
        Type.String({ examples: ['fca14538aa9956a46526bd1d0d11d69e19b5a101'] }),
        Type.Null(),
      ]),
    ),
    model_type: ModelTypeSchema,
    served_model_name: Type.String({ examples: ['thenlper/gte-base'] }),
    sha: Type.Optional(Type.Union([Type.String({ examples: ['null'] }), Type.Null()])),
    tokenization_workers: Type.Integer({ minimum: 0, examples: ['4'] }),
    version: Type.String({ description: 'Router Info', examples: ['0.5.0'] }),
  },
  { ref: 'Info' },
)

export type Info = Static<typeof InfoSchema>

export const OpenAICompatEmbeddingSchema = Type.Object(
  {
    embedding: EmbeddingSchema,
    index: Type.Integer({ minimum: 0, examples: ['0'] }),
    object: Type.String({ examples: ['embedding'] }),
  },
  { ref: 'OpenAICompatEmbedding' },
)

export type OpenAICompatEmbedding = Static<typeof OpenAICompatEmbeddingSchema>

export const OpenAICompatErrorResponseSchema = Type.Object(
  {
    code: Type.Integer({ minimum: 0, maximum: 2147483647 }),
    error_type: ErrorTypeSchema,
    message: Type.String(),
  },
  { ref: 'OpenAICompatErrorResponse' },
)

export type OpenAICompatErrorResponse = Static<typeof OpenAICompatErrorResponseSchema>

export const OpenAICompatRequestSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, examples: ['null'] }), Type.Null()]),
    ),
    encoding_format: Type.Optional(Type.Intersect([EncodingFormatSchema], { default: 'float' })),
    input: InputSchema,
    model: Type.Optional(Type.Union([Type.String({ examples: ['null'] }), Type.Null()])),
    user: Type.Optional(Type.Union([Type.String({ examples: ['null'] }), Type.Null()])),
  },
  { ref: 'OpenAICompatRequest' },
)

export type OpenAICompatRequest = Static<typeof OpenAICompatRequestSchema>

export const OpenAICompatUsageSchema = Type.Object(
  {
    prompt_tokens: Type.Integer({ minimum: 0, examples: ['512'] }),
    total_tokens: Type.Integer({ minimum: 0, examples: ['512'] }),
  },
  { ref: 'OpenAICompatUsage' },
)

export type OpenAICompatUsage = Static<typeof OpenAICompatUsageSchema>

export const OpenAICompatResponseSchema = Type.Object(
  {
    data: Type.Array(OpenAICompatEmbeddingSchema),
    model: Type.String({ examples: ['thenlper/gte-base'] }),
    object: Type.String({ examples: ['list'] }),
    usage: OpenAICompatUsageSchema,
  },
  { ref: 'OpenAICompatResponse' },
)

export type OpenAICompatResponse = Static<typeof OpenAICompatResponseSchema>

export const PredictInputSchema = Type.Union(
  [
    Type.String({ description: 'A single string' }),
    Type.Array(Type.String(), { minItems: 2, maxItems: 2, description: 'A pair of strings' }),
    Type.Array(
      Type.Union([
        Type.Array(Type.String(), { minItems: 1, maxItems: 1, description: 'A single string' }),
        Type.Array(Type.String(), { minItems: 2, maxItems: 2, description: 'A pair of strings' }),
      ]),
      { description: 'A batch' },
    ),
  ],
  {
    ref: 'PredictInput',
    description:
      'Model input. Can be either a single string, a pair of strings or a batch of mixed single and pairs of strings.',
    examples: ['What is Deep Learning?'],
  },
)

export type PredictInput = Static<typeof PredictInputSchema>

export const PredictRequestSchema = Type.Object(
  {
    inputs: PredictInputSchema,
    raw_scores: Type.Optional(Type.Boolean({ examples: ['false'], default: false })),
    truncate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
          examples: ['false'],
        }),
        Type.Null(),
      ]),
    ),
    truncation_direction: Type.Optional(
      Type.Intersect([TruncationDirectionSchema], { default: 'right' }),
    ),
  },
  { ref: 'PredictRequest' },
)

export type PredictRequest = Static<typeof PredictRequestSchema>

export const PredictionSchema = Type.Object(
  {
    label: Type.String({ examples: ['admiration'] }),
    score: Type.Number({
      minimum: -3.4028234663852886e38,
      maximum: 3.4028234663852886e38,
      examples: ['0.5'],
    }),
  },
  { ref: 'Prediction' },
)

export type Prediction = Static<typeof PredictionSchema>

export const PredictResponseSchema = Type.Union(
  [Type.Array(PredictionSchema), Type.Array(Type.Array(PredictionSchema))],
  { ref: 'PredictResponse' },
)

export type PredictResponse = Static<typeof PredictResponseSchema>

export const RankSchema = Type.Object(
  {
    index: Type.Integer({ minimum: 0, examples: ['0'] }),
    score: Type.Number({
      minimum: -3.4028234663852886e38,
      maximum: 3.4028234663852886e38,
      examples: ['1.0'],
    }),
    text: Type.Optional(
      Type.Union([
        Type.String({ examples: ['Deep Learning is ...'], default: 'null' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Rank' },
)

export type Rank = Static<typeof RankSchema>

export const RerankRequestSchema = Type.Object(
  {
    query: Type.String({ examples: ['What is Deep Learning?'] }),
    raw_scores: Type.Optional(Type.Boolean({ examples: ['false'], default: false })),
    return_text: Type.Optional(Type.Boolean({ examples: ['false'], default: false })),
    texts: Type.Array(Type.String(), { examples: [['Deep Learning is ...']] }),
    truncate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
          examples: ['false'],
        }),
        Type.Null(),
      ]),
    ),
    truncation_direction: Type.Optional(
      Type.Intersect([TruncationDirectionSchema], { default: 'right' }),
    ),
  },
  { ref: 'RerankRequest' },
)

export type RerankRequest = Static<typeof RerankRequestSchema>

export const RerankResponseSchema = Type.Array(RankSchema, { ref: 'RerankResponse' })

export type RerankResponse = Static<typeof RerankResponseSchema>

export const SimilarityInputSchema = Type.Object(
  {
    sentences: Type.Array(Type.String(), {
      description: 'A list of strings which will be compared against the source_sentence.',
      examples: [['What is Machine Learning?']],
    }),
    source_sentence: Type.String({
      description:
        'The string that you wish to compare the other strings with. This can be a phrase, sentence,\nor longer passage, depending on the model being used.',
      examples: ['What is Deep Learning?'],
    }),
  },
  { ref: 'SimilarityInput' },
)

export type SimilarityInput = Static<typeof SimilarityInputSchema>

export const SimilarityParametersSchema = Type.Object(
  {
    prompt_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
          examples: ['null'],
          default: 'null',
        }),
        Type.Null(),
      ]),
    ),
    truncate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
          examples: ['false'],
        }),
        Type.Null(),
      ]),
    ),
    truncation_direction: Type.Optional(
      Type.Intersect([TruncationDirectionSchema], { default: 'right' }),
    ),
  },
  { ref: 'SimilarityParameters' },
)

export type SimilarityParameters = Static<typeof SimilarityParametersSchema>

export const SimilarityRequestSchema = Type.Object(
  {
    inputs: SimilarityInputSchema,
    parameters: Type.Optional(
      Type.Union([Type.Intersect([SimilarityParametersSchema], { default: 'null' }), Type.Null()]),
    ),
  },
  { ref: 'SimilarityRequest' },
)

export type SimilarityRequest = Static<typeof SimilarityRequestSchema>

export const SimilarityResponseSchema = Type.Array(
  Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  { ref: 'SimilarityResponse', examples: [[0, 1, 0.5]] },
)

export type SimilarityResponse = Static<typeof SimilarityResponseSchema>

export const SimpleTokenSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0, maximum: 2147483647, examples: [0] }),
    special: Type.Boolean({ examples: ['false'] }),
    start: Type.Optional(Type.Union([Type.Integer({ minimum: 0, examples: [0] }), Type.Null()])),
    stop: Type.Optional(Type.Union([Type.Integer({ minimum: 0, examples: [2] }), Type.Null()])),
    text: Type.String({ examples: ['test'] }),
  },
  { ref: 'SimpleToken' },
)

export type SimpleToken = Static<typeof SimpleTokenSchema>

export const TokenizeInputSchema = Type.Union([Type.String(), Type.Array(Type.String())], {
  ref: 'TokenizeInput',
})

export type TokenizeInput = Static<typeof TokenizeInputSchema>

export const TokenizeRequestSchema = Type.Object(
  {
    add_special_tokens: Type.Optional(Type.Boolean({ examples: ['true'], default: true })),
    inputs: TokenizeInputSchema,
    prompt_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
          examples: ['null'],
          default: 'null',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TokenizeRequest' },
)

export type TokenizeRequest = Static<typeof TokenizeRequestSchema>

export const TokenizeResponseSchema = Type.Array(Type.Array(SimpleTokenSchema), {
  ref: 'TokenizeResponse',
  examples: [[[{ id: 0, special: false, start: 0, stop: 2, text: 'test' }]]],
})

export type TokenizeResponse = Static<typeof TokenizeResponseSchema>
