import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmbeddingEncodingFormatSchema = z.enum(['float', 'base64'])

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

export type AudioEmbeddingInput = z.infer<typeof AudioEmbeddingInputSchema>

export const ClassifyInputSchema = z.object({
  input: z.array(z.string().max(122880)).min(1).max(2048),
  model: z.string().default('default/not-specified').exactOptional(),
  raw_scores: z.boolean().default(false).exactOptional(),
})

export type ClassifyInput = z.infer<typeof ClassifyInputSchema>

export const ClassifyObjectSchema = z.object({ score: z.number(), label: z.string() })

export type ClassifyObject = z.infer<typeof ClassifyObjectSchema>

export const UsageSchema = z.object({ prompt_tokens: z.int(), total_tokens: z.int() })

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

export type ClassifyResult = z.infer<typeof ClassifyResultSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.union([z.string(), z.int()])),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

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

export type ImageEmbeddingInput = z.infer<typeof ImageEmbeddingInputSchema>

export const ModelInfoSchema = z.object({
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

export type OpenAIEmbeddingInputText = z.infer<typeof OpenAIEmbeddingInputTextSchema>

export const OpenAIEmbeddingInputAudioSchema = z.object({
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

export type OpenAIEmbeddingInputAudio = z.infer<typeof OpenAIEmbeddingInputAudioSchema>

export const OpenAIEmbeddingInputImageSchema = z.object({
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

export type OpenAIEmbeddingInputImage = z.infer<typeof OpenAIEmbeddingInputImageSchema>

export const MultiModalOpenAIEmbeddingSchema = z.xor([
  OpenAIEmbeddingInputTextSchema,
  OpenAIEmbeddingInputAudioSchema,
  OpenAIEmbeddingInputImageSchema,
])

export type MultiModalOpenAIEmbedding = z.infer<typeof MultiModalOpenAIEmbeddingSchema>

export const EmbeddingObjectSchema = z.object({
  object: z.literal('embedding').default('embedding').exactOptional(),
  embedding: z.union([z.array(z.number()), z.file(), z.array(z.array(z.number()))]),
  index: z.int(),
})

export type EmbeddingObject = z.infer<typeof EmbeddingObjectSchema>

export const OpenAIEmbeddingResultSchema = z.object({
  object: z.literal('list').default('list').exactOptional(),
  data: z.array(EmbeddingObjectSchema),
  model: z.string(),
  usage: UsageSchema,
  id: z.string().exactOptional(),
  created: z.int().exactOptional(),
})

export type OpenAIEmbeddingResult = z.infer<typeof OpenAIEmbeddingResultSchema>

export const OpenAIModelInfoSchema = z.object({
  data: z.array(ModelInfoSchema),
  object: z.string().default('list').exactOptional(),
})

export type OpenAIModelInfo = z.infer<typeof OpenAIModelInfoSchema>

export const ReRankObjectSchema = z.object({
  relevance_score: z.number(),
  index: z.int(),
  document: z.union([z.string(), z.null()]).exactOptional(),
})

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

export type RerankInput = z.infer<typeof RerankInputSchema>

export const getHealthHandler = defineHandler({ response: z.record(z.string(), z.number()) })

export const getHandler = defineHandler({ response: z.any() })

export const getModelsHandler = defineHandler({ response: OpenAIModelInfoSchema })

export const postEmbeddingsHandler = defineHandler({
  json: MultiModalOpenAIEmbeddingSchema,
  response: OpenAIEmbeddingResultSchema,
})

export const postRerankHandler = defineHandler({
  json: RerankInputSchema,
  response: ReRankResultSchema,
})

export const postClassifyHandler = defineHandler({
  json: ClassifyInputSchema,
  response: ClassifyResultSchema,
})

export const postEmbeddingsImageHandler = defineHandler({
  json: ImageEmbeddingInputSchema,
  response: OpenAIEmbeddingResultSchema,
})

export const postEmbeddingsAudioHandler = defineHandler({
  json: AudioEmbeddingInputSchema,
  response: OpenAIEmbeddingResultSchema,
})

export const getMetricsHandler = defineHandler({ response: z.any() })
