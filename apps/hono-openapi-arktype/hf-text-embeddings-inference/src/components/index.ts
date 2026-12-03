import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ClassifierModelSchema = type({
  id2label: type({ '[string]': 'string' }),
  label2id: type({ '[string]': 'number.integer >= 0' }),
}).configure({ ref: 'ClassifierModel' })

export type ClassifierModel = typeof ClassifierModelSchema.infer

export const InputIdsSchema = type(
  type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).array(),
)
  .or(
    type(
      type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      ).array(),
    ).array(),
  )
  .configure({ ref: 'InputIds' })

export type InputIds = typeof InputIdsSchema.infer

export const DecodeRequestSchema = type({
  ids: InputIdsSchema,
  'skip_special_tokens?': 'boolean',
}).configure({ ref: 'DecodeRequest' })

export type DecodeRequest = typeof DecodeRequestSchema.infer

export const DecodeResponseSchema = type('string[]').configure({ ref: 'DecodeResponse' })

export type DecodeResponse = typeof DecodeResponseSchema.infer

export const InputTypeSchema = type('string')
  .or(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
    ).array(),
  )
  .configure({ ref: 'InputType' })

export type InputType = typeof InputTypeSchema.infer

export const InputSchema = type(InputTypeSchema)
  .or(type(InputTypeSchema).array())
  .configure({ ref: 'Input' })

export type Input = typeof InputSchema.infer

export const TruncationDirectionSchema = type("'Left' | 'Right'").configure({
  ref: 'TruncationDirection',
})

export type TruncationDirection = typeof TruncationDirectionSchema.infer

export const EmbedAllRequestSchema = type({
  inputs: InputSchema,
  'prompt_name?': type('string | null').describe(
    'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
  ),
  'truncate?': type('boolean | null').describe(
    'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
  ),
  'truncation_direction?': TruncationDirectionSchema,
}).configure({ ref: 'EmbedAllRequest' })

export type EmbedAllRequest = typeof EmbedAllRequestSchema.infer

export const EmbedAllResponseSchema = type(
  type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  ).array(),
)
  .array()
  .configure({ ref: 'EmbedAllResponse' })

export type EmbedAllResponse = typeof EmbedAllResponseSchema.infer

export const EmbedRequestSchema = type({
  'dimensions?': type('number.integer >= 0 | null').describe(
    'The number of dimensions that the output embeddings should have. If not set, the original\nshape of the representation will be returned instead.',
  ),
  inputs: InputSchema,
  'normalize?': 'boolean',
  'prompt_name?': type('string | null').describe(
    'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
  ),
  'truncate?': type('boolean | null').describe(
    'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
  ),
  'truncation_direction?': TruncationDirectionSchema,
}).configure({ ref: 'EmbedRequest' })

export type EmbedRequest = typeof EmbedRequestSchema.infer

export const EmbedResponseSchema = type(
  type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
)
  .array()
  .configure({ ref: 'EmbedResponse' })

export type EmbedResponse = typeof EmbedResponseSchema.infer

export const EmbedSparseRequestSchema = type({
  inputs: InputSchema,
  'prompt_name?': type('string | null').describe(
    'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
  ),
  'truncate?': type('boolean | null').describe(
    'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
  ),
  'truncation_direction?': TruncationDirectionSchema,
}).configure({ ref: 'EmbedSparseRequest' })

export type EmbedSparseRequest = typeof EmbedSparseRequestSchema.infer

export const SparseValueSchema = type({
  index: 'number.integer >= 0',
  value: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'SparseValue' })

export type SparseValue = typeof SparseValueSchema.infer

export const EmbedSparseResponseSchema = type(type(SparseValueSchema).array())
  .array()
  .configure({ ref: 'EmbedSparseResponse' })

export type EmbedSparseResponse = typeof EmbedSparseResponseSchema.infer

export const EmbeddingSchema = type(
  type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
)
  .or('string')
  .configure({ ref: 'Embedding' })

export type Embedding = typeof EmbeddingSchema.infer

export const EmbeddingModelSchema = type({ pooling: 'string' }).configure({ ref: 'EmbeddingModel' })

export type EmbeddingModel = typeof EmbeddingModelSchema.infer

export const EncodingFormatSchema = type("'float' | 'base64'").configure({ ref: 'EncodingFormat' })

export type EncodingFormat = typeof EncodingFormatSchema.infer

export const ErrorTypeSchema = type(
  "'Unhealthy' | 'Backend' | 'Overloaded' | 'Validation' | 'Tokenizer' | 'Empty'",
).configure({ ref: 'ErrorType' })

export type ErrorType = typeof ErrorTypeSchema.infer

export const ErrorResponseSchema = type({ error: 'string', error_type: ErrorTypeSchema }).configure(
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ModelTypeSchema = type(
  type(type({ classifier: ClassifierModelSchema })).or(type({ embedding: EmbeddingModelSchema })),
)
  .or(type({ reranker: ClassifierModelSchema }))
  .configure({ ref: 'ModelType' })

export type ModelType = typeof ModelTypeSchema.infer

export const InfoSchema = type({
  auto_truncate: 'boolean',
  'docker_label?': 'string | null',
  'max_batch_requests?': 'number.integer >= 0 | null',
  max_batch_tokens: 'number.integer >= 0',
  max_client_batch_size: 'number.integer >= 0',
  max_concurrent_requests: type('number.integer >= 0').describe('Router Parameters'),
  max_input_length: 'number.integer >= 0',
  model_dtype: 'string',
  model_id: type('string').describe('Model info'),
  'model_sha?': 'string | null',
  model_type: ModelTypeSchema,
  served_model_name: 'string',
  'sha?': 'string | null',
  tokenization_workers: 'number.integer >= 0',
  version: type('string').describe('Router Info'),
}).configure({ ref: 'Info' })

export type Info = typeof InfoSchema.infer

export const OpenAICompatEmbeddingSchema = type({
  embedding: EmbeddingSchema,
  index: 'number.integer >= 0',
  object: 'string',
}).configure({ ref: 'OpenAICompatEmbedding' })

export type OpenAICompatEmbedding = typeof OpenAICompatEmbeddingSchema.infer

export const OpenAICompatErrorResponseSchema = type({
  code: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  error_type: ErrorTypeSchema,
  message: 'string',
}).configure({ ref: 'OpenAICompatErrorResponse' })

export type OpenAICompatErrorResponse = typeof OpenAICompatErrorResponseSchema.infer

export const OpenAICompatRequestSchema = type({
  'dimensions?': 'number.integer >= 0 | null',
  'encoding_format?': EncodingFormatSchema,
  input: InputSchema,
  'model?': 'string | null',
  'user?': 'string | null',
}).configure({ ref: 'OpenAICompatRequest' })

export type OpenAICompatRequest = typeof OpenAICompatRequestSchema.infer

export const OpenAICompatUsageSchema = type({
  prompt_tokens: 'number.integer >= 0',
  total_tokens: 'number.integer >= 0',
}).configure({ ref: 'OpenAICompatUsage' })

export type OpenAICompatUsage = typeof OpenAICompatUsageSchema.infer

export const OpenAICompatResponseSchema = type({
  data: type(OpenAICompatEmbeddingSchema).array(),
  model: 'string',
  object: 'string',
  usage: OpenAICompatUsageSchema,
}).configure({ ref: 'OpenAICompatResponse' })

export type OpenAICompatResponse = typeof OpenAICompatResponseSchema.infer

export const PredictInputSchema = type(
  type(type('string').describe('A single string')).or(
    type('string[]').and(type('unknown[] == 2')).describe('A pair of strings'),
  ),
)
  .or(
    type(
      type(type('string[]').and(type('unknown[] == 1')).describe('A single string')).or(
        type('string[]').and(type('unknown[] == 2')).describe('A pair of strings'),
      ),
    )
      .array()
      .describe('A batch'),
  )
  .describe(
    'Model input. Can be either a single string, a pair of strings or a batch of mixed single and pairs of strings.',
  )
  .configure({ ref: 'PredictInput' })

export type PredictInput = typeof PredictInputSchema.infer

export const PredictRequestSchema = type({
  inputs: PredictInputSchema,
  'raw_scores?': 'boolean',
  'truncate?': type('boolean | null').describe(
    'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
  ),
  'truncation_direction?': TruncationDirectionSchema,
}).configure({ ref: 'PredictRequest' })

export type PredictRequest = typeof PredictRequestSchema.infer

export const PredictionSchema = type({
  label: 'string',
  score: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'Prediction' })

export type Prediction = typeof PredictionSchema.infer

export const PredictResponseSchema = type(type(PredictionSchema).array())
  .or(type(type(PredictionSchema).array()).array())
  .configure({ ref: 'PredictResponse' })

export type PredictResponse = typeof PredictResponseSchema.infer

export const RankSchema = type({
  index: 'number.integer >= 0',
  score: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'text?': 'string | null',
}).configure({ ref: 'Rank' })

export type Rank = typeof RankSchema.infer

export const RerankRequestSchema = type({
  query: 'string',
  'raw_scores?': 'boolean',
  'return_text?': 'boolean',
  texts: 'string[]',
  'truncate?': type('boolean | null').describe(
    'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
  ),
  'truncation_direction?': TruncationDirectionSchema,
}).configure({ ref: 'RerankRequest' })

export type RerankRequest = typeof RerankRequestSchema.infer

export const RerankResponseSchema = type(RankSchema).array().configure({ ref: 'RerankResponse' })

export type RerankResponse = typeof RerankResponseSchema.infer

export const SimilarityInputSchema = type({
  sentences: type('string[]').describe(
    'A list of strings which will be compared against the source_sentence.',
  ),
  source_sentence: type('string').describe(
    'The string that you wish to compare the other strings with. This can be a phrase, sentence,\nor longer passage, depending on the model being used.',
  ),
}).configure({ ref: 'SimilarityInput' })

export type SimilarityInput = typeof SimilarityInputSchema.infer

export const SimilarityParametersSchema = type({
  'prompt_name?': type('string | null').describe(
    'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
  ),
  'truncate?': type('boolean | null').describe(
    'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
  ),
  'truncation_direction?': TruncationDirectionSchema,
}).configure({ ref: 'SimilarityParameters' })

export type SimilarityParameters = typeof SimilarityParametersSchema.infer

export const SimilarityRequestSchema = type({
  inputs: SimilarityInputSchema,
  'parameters?': type(SimilarityParametersSchema).or('null'),
}).configure({ ref: 'SimilarityRequest' })

export type SimilarityRequest = typeof SimilarityRequestSchema.infer

export const SimilarityResponseSchema = type(
  type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
)
  .array()
  .configure({ ref: 'SimilarityResponse' })

export type SimilarityResponse = typeof SimilarityResponseSchema.infer

export const SimpleTokenSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  special: 'boolean',
  'start?': 'number.integer >= 0 | null',
  'stop?': 'number.integer >= 0 | null',
  text: 'string',
}).configure({ ref: 'SimpleToken' })

export type SimpleToken = typeof SimpleTokenSchema.infer

export const TokenizeInputSchema = type('string | string[]').configure({ ref: 'TokenizeInput' })

export type TokenizeInput = typeof TokenizeInputSchema.infer

export const TokenizeRequestSchema = type({
  'add_special_tokens?': 'boolean',
  inputs: TokenizeInputSchema,
  'prompt_name?': type('string | null').describe(
    'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
  ),
}).configure({ ref: 'TokenizeRequest' })

export type TokenizeRequest = typeof TokenizeRequestSchema.infer

export const TokenizeResponseSchema = type(type(SimpleTokenSchema).array())
  .array()
  .configure({ ref: 'TokenizeResponse' })

export type TokenizeResponse = typeof TokenizeResponseSchema.infer
