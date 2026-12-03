import { t } from 'elysia'

export const ClassifierModelSchema = t.Object({
  id2label: t.Record(t.String(), t.String(), { example: { '0': 'LABEL' } }),
  label2id: t.Record(t.String(), t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
    example: { LABEL: 0 },
  }),
})

export const InputIdsSchema = t.Union([
  t.Array(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 })),
  t.Array(t.Array(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }))),
])

export const DecodeRequestSchema = t.Object({
  ids: InputIdsSchema,
  skip_special_tokens: t.Optional(t.Boolean({ example: 'true', default: 'true' })),
})

export const DecodeResponseSchema = t.Array(t.String(), { example: ['test'] })

export const InputTypeSchema = t.Union([
  t.String(),
  t.Array(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 })),
])

export const InputSchema = t.Union([InputTypeSchema, t.Array(InputTypeSchema)])

export const TruncationDirectionSchema = t.UnionEnum(['Left', 'Right'], { default: undefined })

export const EmbedAllRequestSchema = t.Object({
  inputs: InputSchema,
  prompt_name: t.Optional(
    t.Union([
      t.String({
        example: 'null',
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  truncate: t.Optional(
    t.Union([
      t.Boolean({
        example: 'false',
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      }),
      t.Null(),
    ]),
  ),
  truncation_direction: t.Optional(TruncationDirectionSchema),
})

export const EmbedAllResponseSchema = t.Array(t.Array(t.Array(t.Number({ format: 'float' }))), {
  example: [[[0, 1, 2]]],
})

export const EmbedRequestSchema = t.Object({
  dimensions: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 'null',
        description:
          'The number of dimensions that the output embeddings should have. If not set, the original\nshape of the representation will be returned instead.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  inputs: InputSchema,
  normalize: t.Optional(t.Boolean({ example: 'true', default: 'true' })),
  prompt_name: t.Optional(
    t.Union([
      t.String({
        example: 'null',
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  truncate: t.Optional(
    t.Union([
      t.Boolean({
        example: 'false',
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      }),
      t.Null(),
    ]),
  ),
  truncation_direction: t.Optional(TruncationDirectionSchema),
})

export const EmbedResponseSchema = t.Array(t.Array(t.Number({ format: 'float' })), {
  example: [[0, 1, 2]],
})

export const EmbedSparseRequestSchema = t.Object({
  inputs: InputSchema,
  prompt_name: t.Optional(
    t.Union([
      t.String({
        example: 'null',
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  truncate: t.Optional(
    t.Union([
      t.Boolean({
        example: 'false',
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      }),
      t.Null(),
    ]),
  ),
  truncation_direction: t.Optional(TruncationDirectionSchema),
})

export const SparseValueSchema = t.Object({
  index: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  value: t.Number({ format: 'float' }),
})

export const EmbedSparseResponseSchema = t.Array(t.Array(SparseValueSchema))

export const EmbeddingSchema = t.Union([t.Array(t.Number({ format: 'float' })), t.String()])

export const EmbeddingModelSchema = t.Object({ pooling: t.String({ example: 'cls' }) })

export const EncodingFormatSchema = t.UnionEnum(['float', 'base64'], { default: undefined })

export const ErrorTypeSchema = t.UnionEnum(
  ['Unhealthy', 'Backend', 'Overloaded', 'Validation', 'Tokenizer', 'Empty'],
  { default: undefined },
)

export const ErrorResponseSchema = t.Object({ error: t.String(), error_type: ErrorTypeSchema })

export const ModelTypeSchema = t.Union([
  t.Object({ classifier: ClassifierModelSchema }),
  t.Object({ embedding: EmbeddingModelSchema }),
  t.Object({ reranker: ClassifierModelSchema }),
])

export const InfoSchema = t.Object({
  auto_truncate: t.Boolean(),
  docker_label: t.Optional(t.Union([t.String({ example: 'null' }), t.Null()])),
  max_batch_requests: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9007199254740991, example: 'null', default: 'null' }),
      t.Null(),
    ]),
  ),
  max_batch_tokens: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '2048' }),
  max_client_batch_size: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '32' }),
  max_concurrent_requests: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    example: '128',
    description: 'Router Parameters',
  }),
  max_input_length: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '512' }),
  model_dtype: t.String({ example: 'float16' }),
  model_id: t.String({ example: 'thenlper/gte-base', description: 'Model info' }),
  model_sha: t.Optional(
    t.Union([t.String({ example: 'fca14538aa9956a46526bd1d0d11d69e19b5a101' }), t.Null()]),
  ),
  model_type: ModelTypeSchema,
  served_model_name: t.String({ example: 'thenlper/gte-base' }),
  sha: t.Optional(t.Union([t.String({ example: 'null' }), t.Null()])),
  tokenization_workers: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '4' }),
  version: t.String({ example: '0.5.0', description: 'Router Info' }),
})

export const OpenAICompatEmbeddingSchema = t.Object({
  embedding: EmbeddingSchema,
  index: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '0' }),
  object: t.String({ example: 'embedding' }),
})

export const OpenAICompatErrorResponseSchema = t.Object({
  code: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  error_type: ErrorTypeSchema,
  message: t.String(),
})

export const OpenAICompatRequestSchema = t.Object({
  dimensions: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 9007199254740991, example: 'null', default: 'null' }),
      t.Null(),
    ]),
  ),
  encoding_format: t.Optional(EncodingFormatSchema),
  input: InputSchema,
  model: t.Optional(t.Union([t.String({ example: 'null' }), t.Null()])),
  user: t.Optional(t.Union([t.String({ example: 'null' }), t.Null()])),
})

export const OpenAICompatUsageSchema = t.Object({
  prompt_tokens: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '512' }),
  total_tokens: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '512' }),
})

export const OpenAICompatResponseSchema = t.Object({
  data: t.Array(OpenAICompatEmbeddingSchema),
  model: t.String({ example: 'thenlper/gte-base' }),
  object: t.String({ example: 'list' }),
  usage: OpenAICompatUsageSchema,
})

export const PredictInputSchema = t.Union(
  [
    t.String({ description: 'A single string' }),
    t.Array(t.String(), { minItems: 2, maxItems: 2, description: 'A pair of strings' }),
    t.Array(
      t.Union([
        t.Array(t.String(), { minItems: 1, maxItems: 1, description: 'A single string' }),
        t.Array(t.String(), { minItems: 2, maxItems: 2, description: 'A pair of strings' }),
      ]),
      { description: 'A batch' },
    ),
  ],
  {
    example: 'What is Deep Learning?',
    description:
      'Model input. Can be either a single string, a pair of strings or a batch of mixed single and pairs of strings.',
  },
)

export const PredictRequestSchema = t.Object({
  inputs: PredictInputSchema,
  raw_scores: t.Optional(t.Boolean({ example: 'false', default: 'false' })),
  truncate: t.Optional(
    t.Union([
      t.Boolean({
        example: 'false',
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      }),
      t.Null(),
    ]),
  ),
  truncation_direction: t.Optional(TruncationDirectionSchema),
})

export const PredictionSchema = t.Object({
  label: t.String({ example: 'admiration' }),
  score: t.Number({ format: 'float', example: '0.5' }),
})

export const PredictResponseSchema = t.Union([
  t.Array(PredictionSchema),
  t.Array(t.Array(PredictionSchema)),
])

export const RankSchema = t.Object({
  index: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '0' }),
  score: t.Number({ format: 'float', example: '1.0' }),
  text: t.Optional(
    t.Union([t.String({ example: 'Deep Learning is ...', default: 'null' }), t.Null()]),
  ),
})

export const RerankRequestSchema = t.Object({
  query: t.String({ example: 'What is Deep Learning?' }),
  raw_scores: t.Optional(t.Boolean({ example: 'false', default: 'false' })),
  return_text: t.Optional(t.Boolean({ example: 'false', default: 'false' })),
  texts: t.Array(t.String(), { example: ['Deep Learning is ...'] }),
  truncate: t.Optional(
    t.Union([
      t.Boolean({
        example: 'false',
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      }),
      t.Null(),
    ]),
  ),
  truncation_direction: t.Optional(TruncationDirectionSchema),
})

export const RerankResponseSchema = t.Array(RankSchema)

export const SimilarityInputSchema = t.Object({
  sentences: t.Array(t.String(), {
    example: ['What is Machine Learning?'],
    description: 'A list of strings which will be compared against the source_sentence.',
  }),
  source_sentence: t.String({
    example: 'What is Deep Learning?',
    description:
      'The string that you wish to compare the other strings with. This can be a phrase, sentence,\nor longer passage, depending on the model being used.',
  }),
})

export const SimilarityParametersSchema = t.Object({
  prompt_name: t.Optional(
    t.Union([
      t.String({
        example: 'null',
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  truncate: t.Optional(
    t.Union([
      t.Boolean({
        example: 'false',
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      }),
      t.Null(),
    ]),
  ),
  truncation_direction: t.Optional(TruncationDirectionSchema),
})

export const SimilarityRequestSchema = t.Object({
  inputs: SimilarityInputSchema,
  parameters: t.Optional(t.Union([SimilarityParametersSchema, t.Null()])),
})

export const SimilarityResponseSchema = t.Array(t.Number({ format: 'float' }), {
  example: [0, 1, 0.5],
})

export const SimpleTokenSchema = t.Object({
  id: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 0 }),
  special: t.Boolean({ example: 'false' }),
  start: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, example: 0 }), t.Null()]),
  ),
  stop: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, example: 2 }), t.Null()]),
  ),
  text: t.String({ example: 'test' }),
})

export const TokenizeInputSchema = t.Union([t.String(), t.Array(t.String())])

export const TokenizeRequestSchema = t.Object({
  add_special_tokens: t.Optional(t.Boolean({ example: 'true', default: 'true' })),
  inputs: TokenizeInputSchema,
  prompt_name: t.Optional(
    t.Union([
      t.String({
        example: 'null',
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
})

export const TokenizeResponseSchema = t.Array(t.Array(SimpleTokenSchema), {
  example: [[{ id: 0, special: false, start: 0, stop: 2, text: 'test' }]],
})
