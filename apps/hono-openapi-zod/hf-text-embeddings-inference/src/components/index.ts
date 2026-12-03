import * as z from 'zod'

export const ClassifierModelSchema = z
  .object({
    id2label: z.record(z.string(), z.string()).meta({ examples: [{ '0': 'LABEL' }] }),
    label2id: z.record(z.string(), z.int().min(0)).meta({ examples: [{ LABEL: 0 }] }),
  })
  .meta({ ref: 'ClassifierModel' })

export type ClassifierModel = z.infer<typeof ClassifierModelSchema>

export const InputIdsSchema = z
  .xor([z.array(z.int32().min(0)), z.array(z.array(z.int32().min(0)))])
  .meta({ ref: 'InputIds' })

export type InputIds = z.infer<typeof InputIdsSchema>

export const DecodeRequestSchema = z
  .object({
    ids: InputIdsSchema,
    skip_special_tokens: z
      .boolean()
      .default(true)
      .meta({ examples: ['true'] })
      .exactOptional(),
  })
  .meta({ ref: 'DecodeRequest' })

export type DecodeRequest = z.infer<typeof DecodeRequestSchema>

export const DecodeResponseSchema = z
  .array(z.string())
  .meta({ examples: [['test']] })
  .meta({ ref: 'DecodeResponse' })

export type DecodeResponse = z.infer<typeof DecodeResponseSchema>

export const InputTypeSchema = z
  .xor([z.string(), z.array(z.int32().min(0))])
  .meta({ ref: 'InputType' })

export type InputType = z.infer<typeof InputTypeSchema>

export const InputSchema = z.xor([InputTypeSchema, z.array(InputTypeSchema)]).meta({ ref: 'Input' })

export type Input = z.infer<typeof InputSchema>

export const TruncationDirectionSchema = z
  .enum(['Left', 'Right'])
  .meta({ ref: 'TruncationDirection' })

export type TruncationDirection = z.infer<typeof TruncationDirectionSchema>

export const EmbedAllRequestSchema = z
  .object({
    inputs: InputSchema,
    prompt_name: z
      .string()
      .nullable()
      .default('null')
      .meta({
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        examples: ['null'],
      })
      .exactOptional(),
    truncate: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
        examples: ['false'],
      })
      .exactOptional(),
    truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
  })
  .meta({ ref: 'EmbedAllRequest' })

export type EmbedAllRequest = z.infer<typeof EmbedAllRequestSchema>

export const EmbedAllResponseSchema = z
  .array(z.array(z.array(z.float32())))
  .meta({ examples: [[[[0, 1, 2]]]] })
  .meta({ ref: 'EmbedAllResponse' })

export type EmbedAllResponse = z.infer<typeof EmbedAllResponseSchema>

export const EmbedRequestSchema = z
  .object({
    dimensions: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'The number of dimensions that the output embeddings should have. If not set, the original\nshape of the representation will be returned instead.',
        examples: ['null'],
      })
      .exactOptional(),
    inputs: InputSchema,
    normalize: z
      .boolean()
      .default(true)
      .meta({ examples: ['true'] })
      .exactOptional(),
    prompt_name: z
      .string()
      .nullable()
      .default('null')
      .meta({
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        examples: ['null'],
      })
      .exactOptional(),
    truncate: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
        examples: ['false'],
      })
      .exactOptional(),
    truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
  })
  .meta({ ref: 'EmbedRequest' })

export type EmbedRequest = z.infer<typeof EmbedRequestSchema>

export const EmbedResponseSchema = z
  .array(z.array(z.float32()))
  .meta({ examples: [[[0, 1, 2]]] })
  .meta({ ref: 'EmbedResponse' })

export type EmbedResponse = z.infer<typeof EmbedResponseSchema>

export const EmbedSparseRequestSchema = z
  .object({
    inputs: InputSchema,
    prompt_name: z
      .string()
      .nullable()
      .default('null')
      .meta({
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        examples: ['null'],
      })
      .exactOptional(),
    truncate: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
        examples: ['false'],
      })
      .exactOptional(),
    truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
  })
  .meta({ ref: 'EmbedSparseRequest' })

export type EmbedSparseRequest = z.infer<typeof EmbedSparseRequestSchema>

export const SparseValueSchema = z
  .object({ index: z.int().min(0), value: z.float32() })
  .meta({ ref: 'SparseValue' })

export type SparseValue = z.infer<typeof SparseValueSchema>

export const EmbedSparseResponseSchema = z
  .array(z.array(SparseValueSchema))
  .meta({ ref: 'EmbedSparseResponse' })

export type EmbedSparseResponse = z.infer<typeof EmbedSparseResponseSchema>

export const EmbeddingSchema = z.xor([z.array(z.float32()), z.string()]).meta({ ref: 'Embedding' })

export type Embedding = z.infer<typeof EmbeddingSchema>

export const EmbeddingModelSchema = z
  .object({ pooling: z.string().meta({ examples: ['cls'] }) })
  .meta({ ref: 'EmbeddingModel' })

export type EmbeddingModel = z.infer<typeof EmbeddingModelSchema>

export const EncodingFormatSchema = z.enum(['float', 'base64']).meta({ ref: 'EncodingFormat' })

export type EncodingFormat = z.infer<typeof EncodingFormatSchema>

export const ErrorTypeSchema = z
  .enum(['Unhealthy', 'Backend', 'Overloaded', 'Validation', 'Tokenizer', 'Empty'])
  .meta({ ref: 'ErrorType' })

export type ErrorType = z.infer<typeof ErrorTypeSchema>

export const ErrorResponseSchema = z
  .object({ error: z.string(), error_type: ErrorTypeSchema })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ModelTypeSchema = z
  .xor([
    z.object({ classifier: ClassifierModelSchema }),
    z.object({ embedding: EmbeddingModelSchema }),
    z.object({ reranker: ClassifierModelSchema }),
  ])
  .meta({ ref: 'ModelType' })

export type ModelType = z.infer<typeof ModelTypeSchema>

export const InfoSchema = z
  .object({
    auto_truncate: z.boolean(),
    docker_label: z
      .string()
      .nullable()
      .meta({ examples: ['null'] })
      .exactOptional(),
    max_batch_requests: z
      .int()
      .min(0)
      .nullable()
      .meta({ examples: ['null'] })
      .exactOptional(),
    max_batch_tokens: z
      .int()
      .min(0)
      .meta({ examples: ['2048'] }),
    max_client_batch_size: z
      .int()
      .min(0)
      .meta({ examples: ['32'] }),
    max_concurrent_requests: z
      .int()
      .min(0)
      .meta({ description: 'Router Parameters', examples: ['128'] }),
    max_input_length: z
      .int()
      .min(0)
      .meta({ examples: ['512'] }),
    model_dtype: z.string().meta({ examples: ['float16'] }),
    model_id: z.string().meta({ description: 'Model info', examples: ['thenlper/gte-base'] }),
    model_sha: z
      .string()
      .nullable()
      .meta({ examples: ['fca14538aa9956a46526bd1d0d11d69e19b5a101'] })
      .exactOptional(),
    model_type: ModelTypeSchema,
    served_model_name: z.string().meta({ examples: ['thenlper/gte-base'] }),
    sha: z
      .string()
      .nullable()
      .meta({ examples: ['null'] })
      .exactOptional(),
    tokenization_workers: z
      .int()
      .min(0)
      .meta({ examples: ['4'] }),
    version: z.string().meta({ description: 'Router Info', examples: ['0.5.0'] }),
  })
  .meta({ ref: 'Info' })

export type Info = z.infer<typeof InfoSchema>

export const OpenAICompatEmbeddingSchema = z
  .object({
    embedding: EmbeddingSchema,
    index: z
      .int()
      .min(0)
      .meta({ examples: ['0'] }),
    object: z.string().meta({ examples: ['embedding'] }),
  })
  .meta({ ref: 'OpenAICompatEmbedding' })

export type OpenAICompatEmbedding = z.infer<typeof OpenAICompatEmbeddingSchema>

export const OpenAICompatErrorResponseSchema = z
  .object({ code: z.int32().min(0), error_type: ErrorTypeSchema, message: z.string() })
  .meta({ ref: 'OpenAICompatErrorResponse' })

export type OpenAICompatErrorResponse = z.infer<typeof OpenAICompatErrorResponseSchema>

export const OpenAICompatRequestSchema = z
  .object({
    dimensions: z
      .int()
      .min(0)
      .nullable()
      .meta({ examples: ['null'] })
      .exactOptional(),
    encoding_format: EncodingFormatSchema.default('float').exactOptional(),
    input: InputSchema,
    model: z
      .string()
      .nullable()
      .meta({ examples: ['null'] })
      .exactOptional(),
    user: z
      .string()
      .nullable()
      .meta({ examples: ['null'] })
      .exactOptional(),
  })
  .meta({ ref: 'OpenAICompatRequest' })

export type OpenAICompatRequest = z.infer<typeof OpenAICompatRequestSchema>

export const OpenAICompatUsageSchema = z
  .object({
    prompt_tokens: z
      .int()
      .min(0)
      .meta({ examples: ['512'] }),
    total_tokens: z
      .int()
      .min(0)
      .meta({ examples: ['512'] }),
  })
  .meta({ ref: 'OpenAICompatUsage' })

export type OpenAICompatUsage = z.infer<typeof OpenAICompatUsageSchema>

export const OpenAICompatResponseSchema = z
  .object({
    data: z.array(OpenAICompatEmbeddingSchema),
    model: z.string().meta({ examples: ['thenlper/gte-base'] }),
    object: z.string().meta({ examples: ['list'] }),
    usage: OpenAICompatUsageSchema,
  })
  .meta({ ref: 'OpenAICompatResponse' })

export type OpenAICompatResponse = z.infer<typeof OpenAICompatResponseSchema>

export const PredictInputSchema = z
  .xor([
    z.string().meta({ description: 'A single string' }),
    z.array(z.string()).length(2).meta({ description: 'A pair of strings' }),
    z
      .array(
        z.xor([
          z.array(z.string()).length(1).meta({ description: 'A single string' }),
          z.array(z.string()).length(2).meta({ description: 'A pair of strings' }),
        ]),
      )
      .meta({ description: 'A batch' }),
  ])
  .meta({
    description:
      'Model input. Can be either a single string, a pair of strings or a batch of mixed single and pairs of strings.',
    examples: ['What is Deep Learning?'],
  })
  .meta({ ref: 'PredictInput' })

export type PredictInput = z.infer<typeof PredictInputSchema>

export const PredictRequestSchema = z
  .object({
    inputs: PredictInputSchema,
    raw_scores: z
      .boolean()
      .default(false)
      .meta({ examples: ['false'] })
      .exactOptional(),
    truncate: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
        examples: ['false'],
      })
      .exactOptional(),
    truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
  })
  .meta({ ref: 'PredictRequest' })

export type PredictRequest = z.infer<typeof PredictRequestSchema>

export const PredictionSchema = z
  .object({
    label: z.string().meta({ examples: ['admiration'] }),
    score: z.float32().meta({ examples: ['0.5'] }),
  })
  .meta({ ref: 'Prediction' })

export type Prediction = z.infer<typeof PredictionSchema>

export const PredictResponseSchema = z
  .xor([z.array(PredictionSchema), z.array(z.array(PredictionSchema))])
  .meta({ ref: 'PredictResponse' })

export type PredictResponse = z.infer<typeof PredictResponseSchema>

export const RankSchema = z
  .object({
    index: z
      .int()
      .min(0)
      .meta({ examples: ['0'] }),
    score: z.float32().meta({ examples: ['1.0'] }),
    text: z
      .string()
      .nullable()
      .default('null')
      .meta({ examples: ['Deep Learning is ...'] })
      .exactOptional(),
  })
  .meta({ ref: 'Rank' })

export type Rank = z.infer<typeof RankSchema>

export const RerankRequestSchema = z
  .object({
    query: z.string().meta({ examples: ['What is Deep Learning?'] }),
    raw_scores: z
      .boolean()
      .default(false)
      .meta({ examples: ['false'] })
      .exactOptional(),
    return_text: z
      .boolean()
      .default(false)
      .meta({ examples: ['false'] })
      .exactOptional(),
    texts: z.array(z.string()).meta({ examples: [['Deep Learning is ...']] }),
    truncate: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
        examples: ['false'],
      })
      .exactOptional(),
    truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
  })
  .meta({ ref: 'RerankRequest' })

export type RerankRequest = z.infer<typeof RerankRequestSchema>

export const RerankResponseSchema = z.array(RankSchema).meta({ ref: 'RerankResponse' })

export type RerankResponse = z.infer<typeof RerankResponseSchema>

export const SimilarityInputSchema = z
  .object({
    sentences: z
      .array(z.string())
      .meta({
        description: 'A list of strings which will be compared against the source_sentence.',
        examples: [['What is Machine Learning?']],
      }),
    source_sentence: z
      .string()
      .meta({
        description:
          'The string that you wish to compare the other strings with. This can be a phrase, sentence,\nor longer passage, depending on the model being used.',
        examples: ['What is Deep Learning?'],
      }),
  })
  .meta({ ref: 'SimilarityInput' })

export type SimilarityInput = z.infer<typeof SimilarityInputSchema>

export const SimilarityParametersSchema = z
  .object({
    prompt_name: z
      .string()
      .nullable()
      .default('null')
      .meta({
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        examples: ['null'],
      })
      .exactOptional(),
    truncate: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
        examples: ['false'],
      })
      .exactOptional(),
    truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
  })
  .meta({ ref: 'SimilarityParameters' })

export type SimilarityParameters = z.infer<typeof SimilarityParametersSchema>

export const SimilarityRequestSchema = z
  .object({
    inputs: SimilarityInputSchema,
    parameters: SimilarityParametersSchema.nullable().default('null').exactOptional(),
  })
  .meta({ ref: 'SimilarityRequest' })

export type SimilarityRequest = z.infer<typeof SimilarityRequestSchema>

export const SimilarityResponseSchema = z
  .array(z.float32())
  .meta({ examples: [[0, 1, 0.5]] })
  .meta({ ref: 'SimilarityResponse' })

export type SimilarityResponse = z.infer<typeof SimilarityResponseSchema>

export const SimpleTokenSchema = z
  .object({
    id: z
      .int32()
      .min(0)
      .meta({ examples: [0] }),
    special: z.boolean().meta({ examples: ['false'] }),
    start: z
      .int()
      .min(0)
      .nullable()
      .meta({ examples: [0] })
      .exactOptional(),
    stop: z
      .int()
      .min(0)
      .nullable()
      .meta({ examples: [2] })
      .exactOptional(),
    text: z.string().meta({ examples: ['test'] }),
  })
  .meta({ ref: 'SimpleToken' })

export type SimpleToken = z.infer<typeof SimpleTokenSchema>

export const TokenizeInputSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'TokenizeInput' })

export type TokenizeInput = z.infer<typeof TokenizeInputSchema>

export const TokenizeRequestSchema = z
  .object({
    add_special_tokens: z
      .boolean()
      .default(true)
      .meta({ examples: ['true'] })
      .exactOptional(),
    inputs: TokenizeInputSchema,
    prompt_name: z
      .string()
      .nullable()
      .default('null')
      .meta({
        description:
          'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
        examples: ['null'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TokenizeRequest' })

export type TokenizeRequest = z.infer<typeof TokenizeRequestSchema>

export const TokenizeResponseSchema = z
  .array(z.array(SimpleTokenSchema))
  .meta({ examples: [[[{ id: 0, special: false, start: 0, stop: 2, text: 'test' }]]] })
  .meta({ ref: 'TokenizeResponse' })

export type TokenizeResponse = z.infer<typeof TokenizeResponseSchema>
