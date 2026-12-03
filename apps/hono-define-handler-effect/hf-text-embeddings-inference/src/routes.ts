import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ClassifierModelSchema = Schema.Struct({
  id2label: Schema.Record(Schema.String, Schema.String).annotate({
    jsonSchemaExamples: [{ '0': 'LABEL' }],
  }),
  label2id: Schema.Record(
    Schema.String,
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ).annotate({ jsonSchemaExamples: [{ LABEL: 0 }] }),
})

export type ClassifierModel = Schema.Schema.Type<typeof ClassifierModelSchema>

export const InputIdsSchema = Schema.Union([
  Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
  Schema.Array(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
  ),
])

export type InputIds = Schema.Schema.Type<typeof InputIdsSchema>

export const DecodeRequestSchema = Schema.Struct({
  ids: InputIdsSchema,
  skip_special_tokens: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ jsonSchemaExamples: ['true'] }),
})

export type DecodeRequest = Schema.Schema.Type<typeof DecodeRequestSchema>

export const DecodeResponseSchema = Schema.Array(Schema.String).annotate({
  jsonSchemaExamples: [['test']],
})

export type DecodeResponse = Schema.Schema.Type<typeof DecodeResponseSchema>

export const InputTypeSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
])

export type InputType = Schema.Schema.Type<typeof InputTypeSchema>

export const InputSchema = Schema.Union([InputTypeSchema, Schema.Array(InputTypeSchema)])

export type Input = Schema.Schema.Type<typeof InputSchema>

export const TruncationDirectionSchema = Schema.Literals(['Left', 'Right'])

export type TruncationDirection = Schema.Schema.Type<typeof TruncationDirectionSchema>

export const EmbedAllRequestSchema = Schema.Struct({
  inputs: InputSchema,
  prompt_name: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('null')))
    .annotate({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      jsonSchemaExamples: ['null'],
    }),
  truncate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  truncation_direction: TruncationDirectionSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('right')),
  ),
})

export type EmbedAllRequest = Schema.Schema.Type<typeof EmbedAllRequestSchema>

export const EmbedAllResponseSchema = Schema.Array(
  Schema.Array(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
).annotate({ jsonSchemaExamples: [[[[0, 1, 2]]]] })

export type EmbedAllResponse = Schema.Schema.Type<typeof EmbedAllResponseSchema>

export const EmbedRequestSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'The number of dimensions that the output embeddings should have. If not set, the original\nshape of the representation will be returned instead.',
      jsonSchemaExamples: ['null'],
    }),
  ),
  inputs: InputSchema,
  normalize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    jsonSchemaExamples: ['true'],
  }),
  prompt_name: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('null')))
    .annotate({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      jsonSchemaExamples: ['null'],
    }),
  truncate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  truncation_direction: TruncationDirectionSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('right')),
  ),
})

export type EmbedRequest = Schema.Schema.Type<typeof EmbedRequestSchema>

export const EmbedResponseSchema = Schema.Array(
  Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
).annotate({ jsonSchemaExamples: [[[0, 1, 2]]] })

export type EmbedResponse = Schema.Schema.Type<typeof EmbedResponseSchema>

export const EmbedSparseRequestSchema = Schema.Struct({
  inputs: InputSchema,
  prompt_name: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('null')))
    .annotate({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      jsonSchemaExamples: ['null'],
    }),
  truncate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  truncation_direction: TruncationDirectionSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('right')),
  ),
})

export type EmbedSparseRequest = Schema.Schema.Type<typeof EmbedSparseRequestSchema>

export const SparseValueSchema = Schema.Struct({
  index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  value: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})

export type SparseValue = Schema.Schema.Type<typeof SparseValueSchema>

export const EmbedSparseResponseSchema = Schema.Array(Schema.Array(SparseValueSchema))

export type EmbedSparseResponse = Schema.Schema.Type<typeof EmbedSparseResponseSchema>

export const EmbeddingSchema = Schema.Union([
  Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  Schema.String,
])

export type Embedding = Schema.Schema.Type<typeof EmbeddingSchema>

export const EmbeddingModelSchema = Schema.Struct({
  pooling: Schema.String.annotate({ jsonSchemaExamples: ['cls'] }),
})

export type EmbeddingModel = Schema.Schema.Type<typeof EmbeddingModelSchema>

export const EncodingFormatSchema = Schema.Literals(['float', 'base64'])

export type EncodingFormat = Schema.Schema.Type<typeof EncodingFormatSchema>

export const ErrorTypeSchema = Schema.Literals([
  'Unhealthy',
  'Backend',
  'Overloaded',
  'Validation',
  'Tokenizer',
  'Empty',
])

export type ErrorType = Schema.Schema.Type<typeof ErrorTypeSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.String,
  error_type: ErrorTypeSchema,
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ModelTypeSchema = Schema.Union([
  Schema.Struct({ classifier: ClassifierModelSchema }),
  Schema.Struct({ embedding: EmbeddingModelSchema }),
  Schema.Struct({ reranker: ClassifierModelSchema }),
])

export type ModelType = Schema.Schema.Type<typeof ModelTypeSchema>

export const InfoSchema = Schema.Struct({
  auto_truncate: Schema.Boolean,
  docker_label: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['null'] }),
  ),
  max_batch_requests: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      jsonSchemaExamples: ['null'],
    }),
  ),
  max_batch_tokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: ['2048'],
  }),
  max_client_batch_size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ jsonSchemaExamples: ['32'] }),
  max_concurrent_requests: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'Router Parameters', jsonSchemaExamples: ['128'] }),
  max_input_length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: ['512'],
  }),
  model_dtype: Schema.String.annotate({ jsonSchemaExamples: ['float16'] }),
  model_id: Schema.String.annotate({
    description: 'Model info',
    jsonSchemaExamples: ['thenlper/gte-base'],
  }),
  model_sha: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['fca14538aa9956a46526bd1d0d11d69e19b5a101'],
    }),
  ),
  model_type: ModelTypeSchema,
  served_model_name: Schema.String.annotate({ jsonSchemaExamples: ['thenlper/gte-base'] }),
  sha: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['null'] })),
  tokenization_workers: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ jsonSchemaExamples: ['4'] }),
  version: Schema.String.annotate({ description: 'Router Info', jsonSchemaExamples: ['0.5.0'] }),
})

export type Info = Schema.Schema.Type<typeof InfoSchema>

export const OpenAICompatEmbeddingSchema = Schema.Struct({
  embedding: EmbeddingSchema,
  index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: ['0'],
  }),
  object: Schema.String.annotate({ jsonSchemaExamples: ['embedding'] }),
})

export type OpenAICompatEmbedding = Schema.Schema.Type<typeof OpenAICompatEmbeddingSchema>

export const OpenAICompatErrorResponseSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  error_type: ErrorTypeSchema,
  message: Schema.String,
})

export type OpenAICompatErrorResponse = Schema.Schema.Type<typeof OpenAICompatErrorResponseSchema>

export const OpenAICompatRequestSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      jsonSchemaExamples: ['null'],
    }),
  ),
  encoding_format: EncodingFormatSchema.pipe(Schema.withDecodingDefault(Effect.succeed('float'))),
  input: InputSchema,
  model: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['null'] }),
  ),
  user: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['null'] })),
})

export type OpenAICompatRequest = Schema.Schema.Type<typeof OpenAICompatRequestSchema>

export const OpenAICompatUsageSchema = Schema.Struct({
  prompt_tokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: ['512'],
  }),
  total_tokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: ['512'],
  }),
})

export type OpenAICompatUsage = Schema.Schema.Type<typeof OpenAICompatUsageSchema>

export const OpenAICompatResponseSchema = Schema.Struct({
  data: Schema.Array(OpenAICompatEmbeddingSchema),
  model: Schema.String.annotate({ jsonSchemaExamples: ['thenlper/gte-base'] }),
  object: Schema.String.annotate({ jsonSchemaExamples: ['list'] }),
  usage: OpenAICompatUsageSchema,
})

export type OpenAICompatResponse = Schema.Schema.Type<typeof OpenAICompatResponseSchema>

export const PredictInputSchema = Schema.Union([
  Schema.String.annotate({ description: 'A single string' }),
  Schema.Array(Schema.String)
    .check(Schema.isBetweenLength(2, 2))
    .annotate({ description: 'A pair of strings' }),
  Schema.Array(
    Schema.Union([
      Schema.Array(Schema.String)
        .check(Schema.isBetweenLength(1, 1))
        .annotate({ description: 'A single string' }),
      Schema.Array(Schema.String)
        .check(Schema.isBetweenLength(2, 2))
        .annotate({ description: 'A pair of strings' }),
    ]),
  ).annotate({ description: 'A batch' }),
]).annotate({
  description:
    'Model input. Can be either a single string, a pair of strings or a batch of mixed single and pairs of strings.',
  jsonSchemaExamples: ['What is Deep Learning?'],
})

export type PredictInput = Schema.Schema.Type<typeof PredictInputSchema>

export const PredictRequestSchema = Schema.Struct({
  inputs: PredictInputSchema,
  raw_scores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: ['false'],
  }),
  truncate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  truncation_direction: TruncationDirectionSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('right')),
  ),
})

export type PredictRequest = Schema.Schema.Type<typeof PredictRequestSchema>

export const PredictionSchema = Schema.Struct({
  label: Schema.String.annotate({ jsonSchemaExamples: ['admiration'] }),
  score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ jsonSchemaExamples: ['0.5'] }),
})

export type Prediction = Schema.Schema.Type<typeof PredictionSchema>

export const PredictResponseSchema = Schema.Union([
  Schema.Array(PredictionSchema),
  Schema.Array(Schema.Array(PredictionSchema)),
])

export type PredictResponse = Schema.Schema.Type<typeof PredictResponseSchema>

export const RankSchema = Schema.Struct({
  index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: ['0'],
  }),
  score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ jsonSchemaExamples: ['1.0'] }),
  text: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('null')))
    .annotate({ jsonSchemaExamples: ['Deep Learning is ...'] }),
})

export type Rank = Schema.Schema.Type<typeof RankSchema>

export const RerankRequestSchema = Schema.Struct({
  query: Schema.String.annotate({ jsonSchemaExamples: ['What is Deep Learning?'] }),
  raw_scores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: ['false'],
  }),
  return_text: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: ['false'],
  }),
  texts: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Deep Learning is ...']] }),
  truncate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  truncation_direction: TruncationDirectionSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('right')),
  ),
})

export type RerankRequest = Schema.Schema.Type<typeof RerankRequestSchema>

export const RerankResponseSchema = Schema.Array(RankSchema)

export type RerankResponse = Schema.Schema.Type<typeof RerankResponseSchema>

export const SimilarityInputSchema = Schema.Struct({
  sentences: Schema.Array(Schema.String).annotate({
    description: 'A list of strings which will be compared against the source_sentence.',
    jsonSchemaExamples: [['What is Machine Learning?']],
  }),
  source_sentence: Schema.String.annotate({
    description:
      'The string that you wish to compare the other strings with. This can be a phrase, sentence,\nor longer passage, depending on the model being used.',
    jsonSchemaExamples: ['What is Deep Learning?'],
  }),
})

export type SimilarityInput = Schema.Schema.Type<typeof SimilarityInputSchema>

export const SimilarityParametersSchema = Schema.Struct({
  prompt_name: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('null')))
    .annotate({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      jsonSchemaExamples: ['null'],
    }),
  truncate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  truncation_direction: TruncationDirectionSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('right')),
  ),
})

export type SimilarityParameters = Schema.Schema.Type<typeof SimilarityParametersSchema>

export const SimilarityRequestSchema = Schema.Struct({
  inputs: SimilarityInputSchema,
  parameters: Schema.NullOr(SimilarityParametersSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed('null')),
  ),
})

export type SimilarityRequest = Schema.Schema.Type<typeof SimilarityRequestSchema>

export const SimilarityResponseSchema = Schema.Array(
  Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
).annotate({ jsonSchemaExamples: [[0, 1, 0.5]] })

export type SimilarityResponse = Schema.Schema.Type<typeof SimilarityResponseSchema>

export const SimpleTokenSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: [0],
  }),
  special: Schema.Boolean.annotate({ jsonSchemaExamples: ['false'] }),
  start: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      jsonSchemaExamples: [0],
    }),
  ),
  stop: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      jsonSchemaExamples: [2],
    }),
  ),
  text: Schema.String.annotate({ jsonSchemaExamples: ['test'] }),
})

export type SimpleToken = Schema.Schema.Type<typeof SimpleTokenSchema>

export const TokenizeInputSchema = Schema.Union([Schema.String, Schema.Array(Schema.String)])

export type TokenizeInput = Schema.Schema.Type<typeof TokenizeInputSchema>

export const TokenizeRequestSchema = Schema.Struct({
  add_special_tokens: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ jsonSchemaExamples: ['true'] }),
  inputs: TokenizeInputSchema,
  prompt_name: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('null')))
    .annotate({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      jsonSchemaExamples: ['null'],
    }),
})

export type TokenizeRequest = Schema.Schema.Type<typeof TokenizeRequestSchema>

export const TokenizeResponseSchema = Schema.Array(Schema.Array(SimpleTokenSchema)).annotate({
  jsonSchemaExamples: [[[{ id: 0, special: false, start: 0, stop: 2, text: 'test' }]]],
})

export type TokenizeResponse = Schema.Schema.Type<typeof TokenizeResponseSchema>

export const postDecodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DecodeRequestSchema),
  response: Schema.toStandardSchemaV1(DecodeResponseSchema),
})

export const postEmbedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmbedRequestSchema),
  response: Schema.toStandardSchemaV1(EmbedResponseSchema),
})

export const postEmbedAllHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmbedAllRequestSchema),
  response: Schema.toStandardSchemaV1(EmbedAllResponseSchema),
})

export const postEmbedSparseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmbedSparseRequestSchema),
  response: Schema.toStandardSchemaV1(EmbedSparseResponseSchema),
})

export const getHealthHandler = defineHandler({})

export const getInfoHandler = defineHandler({ response: Schema.toStandardSchemaV1(InfoSchema) })

export const getMetricsHandler = defineHandler({})

export const postPredictHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PredictRequestSchema),
  response: Schema.toStandardSchemaV1(PredictResponseSchema),
})

export const postRerankHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RerankRequestSchema),
  response: Schema.toStandardSchemaV1(RerankResponseSchema),
})

export const postSimilarityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimilarityRequestSchema),
  response: Schema.toStandardSchemaV1(SimilarityResponseSchema),
})

export const postTokenizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TokenizeRequestSchema),
  response: Schema.toStandardSchemaV1(TokenizeResponseSchema),
})

export const postV1EmbeddingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OpenAICompatRequestSchema),
  response: Schema.toStandardSchemaV1(OpenAICompatResponseSchema),
})
