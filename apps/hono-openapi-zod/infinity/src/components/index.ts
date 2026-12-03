import * as z from 'zod'

export const EmbeddingEncodingFormatSchema = z
  .enum(['float', 'base64'])
  .meta({ ref: 'EmbeddingEncodingFormat' })

export type EmbeddingEncodingFormat = z.infer<typeof EmbeddingEncodingFormatSchema>

export const AudioEmbeddingInputSchema = z
  .object({
    input: z.union([
      z
        .array(
          z.union([
            z
              .string()
              .regex(
                /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
              )
              .meta({
                examples: [
                  'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
                ],
              }),
            z.url().min(1).max(2083),
          ]),
        )
        .min(1)
        .max(32),
      z
        .string()
        .regex(
          /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
        )
        .meta({
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
      z.url().min(1).max(2083),
    ]),
    model: z.string().default('default/not-specified').exactOptional(),
    encoding_format: EmbeddingEncodingFormatSchema.default('float').exactOptional(),
    user: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'LEGACY, DO NO LONGER UPDATE' })
  .meta({ ref: 'AudioEmbeddingInput' })

export type AudioEmbeddingInput = z.infer<typeof AudioEmbeddingInputSchema>

export const ClassifyInputSchema = z
  .object({
    input: z.array(z.string().max(122880)).min(1).max(2048),
    model: z.string().default('default/not-specified').exactOptional(),
    raw_scores: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'ClassifyInput' })

export type ClassifyInput = z.infer<typeof ClassifyInputSchema>

export const ClassifyObjectSchema = z
  .object({ score: z.number(), label: z.string() })
  .meta({ ref: '_ClassifyObject' })

export type ClassifyObject = z.infer<typeof ClassifyObjectSchema>

export const UsageSchema = z
  .object({ prompt_tokens: z.int(), total_tokens: z.int() })
  .meta({ ref: '_Usage' })

export type Usage = z.infer<typeof UsageSchema>

export const ClassifyResultSchema = z
  .object({
    object: z.literal('classify').default('classify').exactOptional(),
    data: z.array(z.array(ClassifyObjectSchema)),
    model: z.string(),
    usage: UsageSchema,
    id: z.string().exactOptional(),
    created: z.int().exactOptional(),
  })
  .meta({ description: 'Result of classification.' })
  .meta({ ref: 'ClassifyResult' })

export type ClassifyResult = z.infer<typeof ClassifyResultSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.union([z.string(), z.int()])), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const ImageEmbeddingInputSchema = z
  .object({
    input: z.union([
      z
        .array(
          z.union([
            z
              .string()
              .regex(
                /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
              )
              .meta({
                examples: [
                  'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
                ],
              }),
            z.url().min(1).max(2083),
          ]),
        )
        .min(1)
        .max(32),
      z
        .string()
        .regex(
          /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
        )
        .meta({
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
      z.url().min(1).max(2083),
    ]),
    model: z.string().default('default/not-specified').exactOptional(),
    encoding_format: EmbeddingEncodingFormatSchema.default('float').exactOptional(),
    user: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'LEGACY, DO NO LONGER UPDATE' })
  .meta({ ref: 'ImageEmbeddingInput' })

export type ImageEmbeddingInput = z.infer<typeof ImageEmbeddingInputSchema>

export const ModelInfoSchema = z
  .object({
    id: z.string(),
    stats: z.object({}),
    object: z.literal('model').default('model').exactOptional(),
    owned_by: z.literal('infinity').default('infinity').exactOptional(),
    created: z.int().exactOptional(),
    backend: z.string().default('').exactOptional(),
    capabilities: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .default([])
      .exactOptional(),
  })
  .meta({ ref: 'ModelInfo' })

export type ModelInfo = z.infer<typeof ModelInfoSchema>

export const OpenAIEmbeddingInputTextSchema = z
  .object({
    model: z.string().default('default/not-specified').exactOptional(),
    encoding_format: EmbeddingEncodingFormatSchema.default('float').exactOptional(),
    user: z.union([z.string(), z.null()]).exactOptional(),
    dimensions: z.int().default(0).exactOptional(),
    input: z.union([z.array(z.string().max(122880)).min(1).max(2048), z.string().max(122880)]),
    modality: z.literal('text').default('text').exactOptional(),
  })
  .meta({ description: 'helper' })
  .meta({ ref: '_OpenAIEmbeddingInput_Text' })

export type OpenAIEmbeddingInputText = z.infer<typeof OpenAIEmbeddingInputTextSchema>

export const OpenAIEmbeddingInputAudioSchema = z
  .object({
    model: z.string().default('default/not-specified').exactOptional(),
    encoding_format: EmbeddingEncodingFormatSchema.default('float').exactOptional(),
    user: z.union([z.string(), z.null()]).exactOptional(),
    dimensions: z.int().default(0).exactOptional(),
    input: z.union([
      z
        .array(
          z.union([
            z
              .string()
              .regex(
                /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
              )
              .meta({
                examples: [
                  'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
                ],
              }),
            z.url().min(1).max(2083),
          ]),
        )
        .min(1)
        .max(32),
      z
        .string()
        .regex(
          /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
        )
        .meta({
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
      z.url().min(1).max(2083),
    ]),
    modality: z.literal('audio').default('audio').exactOptional(),
  })
  .meta({ ref: 'OpenAIEmbeddingInput_Audio' })

export type OpenAIEmbeddingInputAudio = z.infer<typeof OpenAIEmbeddingInputAudioSchema>

export const OpenAIEmbeddingInputImageSchema = z
  .object({
    model: z.string().default('default/not-specified').exactOptional(),
    encoding_format: EmbeddingEncodingFormatSchema.default('float').exactOptional(),
    user: z.union([z.string(), z.null()]).exactOptional(),
    dimensions: z.int().default(0).exactOptional(),
    input: z.union([
      z
        .array(
          z.union([
            z
              .string()
              .regex(
                /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
              )
              .meta({
                examples: [
                  'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
                ],
              }),
            z.url().min(1).max(2083),
          ]),
        )
        .min(1)
        .max(32),
      z
        .string()
        .regex(
          /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
        )
        .meta({
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
      z.url().min(1).max(2083),
    ]),
    modality: z.literal('image').default('image').exactOptional(),
  })
  .meta({ ref: 'OpenAIEmbeddingInput_Image' })

export type OpenAIEmbeddingInputImage = z.infer<typeof OpenAIEmbeddingInputImageSchema>

export const MultiModalOpenAIEmbeddingSchema = z
  .xor([
    OpenAIEmbeddingInputTextSchema,
    OpenAIEmbeddingInputAudioSchema,
    OpenAIEmbeddingInputImageSchema,
  ])
  .meta({ ref: 'MultiModalOpenAIEmbedding' })

export type MultiModalOpenAIEmbedding = z.infer<typeof MultiModalOpenAIEmbeddingSchema>

export const EmbeddingObjectSchema = z
  .object({
    object: z.literal('embedding').default('embedding').exactOptional(),
    embedding: z.union([z.array(z.number()), z.file(), z.array(z.array(z.number()))]),
    index: z.int(),
  })
  .meta({ ref: '_EmbeddingObject' })

export type EmbeddingObject = z.infer<typeof EmbeddingObjectSchema>

export const OpenAIEmbeddingResultSchema = z
  .object({
    object: z.literal('list').default('list').exactOptional(),
    data: z.array(EmbeddingObjectSchema),
    model: z.string(),
    usage: UsageSchema,
    id: z.string().exactOptional(),
    created: z.int().exactOptional(),
  })
  .meta({ ref: 'OpenAIEmbeddingResult' })

export type OpenAIEmbeddingResult = z.infer<typeof OpenAIEmbeddingResultSchema>

export const OpenAIModelInfoSchema = z
  .object({ data: z.array(ModelInfoSchema), object: z.string().default('list').exactOptional() })
  .meta({ ref: 'OpenAIModelInfo' })

export type OpenAIModelInfo = z.infer<typeof OpenAIModelInfoSchema>

export const ReRankObjectSchema = z
  .object({
    relevance_score: z.number(),
    index: z.int(),
    document: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ ref: '_ReRankObject' })

export type ReRankObject = z.infer<typeof ReRankObjectSchema>

export const ReRankResultSchema = z
  .object({
    object: z.literal('rerank').default('rerank').exactOptional(),
    results: z.array(ReRankObjectSchema),
    model: z.string(),
    usage: UsageSchema,
    id: z.string().exactOptional(),
    created: z.int().exactOptional(),
  })
  .meta({ description: 'Following the Cohere protocol for Rerankers.' })
  .meta({ ref: 'ReRankResult' })

export type ReRankResult = z.infer<typeof ReRankResultSchema>

export const RerankInputSchema = z
  .object({
    query: z.string().max(122880),
    documents: z.array(z.string().max(122880)).min(1).max(2048),
    return_documents: z.boolean().default(false).exactOptional(),
    raw_scores: z.boolean().default(false).exactOptional(),
    model: z.string().default('default/not-specified').exactOptional(),
    top_n: z.union([z.int().gt(0), z.null()]).exactOptional(),
  })
  .meta({ description: 'Input for reranking' })
  .meta({ ref: 'RerankInput' })

export type RerankInput = z.infer<typeof RerankInputSchema>
