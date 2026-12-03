import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EmbeddingEncodingFormatSchema = type("'float' | 'base64'").configure({
  ref: 'EmbeddingEncodingFormat',
})

export type EmbeddingEncodingFormat = typeof EmbeddingEncodingFormatSchema.infer

export const AudioEmbeddingInputSchema = type({
  input: type(
    type(
      type(
        type(
          type(
            type('string').and(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ).or(
            type('string.url')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
              ),
          ),
        ).array(),
      ).and(type('1 <= unknown[] <= 32')),
    ).or(
      type('string').and(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ),
  ).or(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  ),
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
})
  .describe('LEGACY, DO NO LONGER UPDATE')
  .configure({ ref: 'AudioEmbeddingInput' })

export type AudioEmbeddingInput = typeof AudioEmbeddingInputSchema.infer

export const ClassifyInputSchema = type({
  input: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 2048')),
  'model?': 'string',
  'raw_scores?': 'boolean',
}).configure({ ref: 'ClassifyInput' })

export type ClassifyInput = typeof ClassifyInputSchema.infer

export const ClassifyObjectSchema = type({ score: 'number', label: 'string' }).configure({
  ref: '_ClassifyObject',
})

export type ClassifyObject = typeof ClassifyObjectSchema.infer

export const UsageSchema = type({
  prompt_tokens: 'number.integer',
  total_tokens: 'number.integer',
}).configure({ ref: '_Usage' })

export type Usage = typeof UsageSchema.infer

export const ClassifyResultSchema = type({
  'object?': "'classify'",
  data: type(type(ClassifyObjectSchema).array()).array(),
  model: 'string',
  usage: UsageSchema,
  'id?': 'string',
  'created?': 'number.integer',
})
  .describe('Result of classification.')
  .configure({ ref: 'ClassifyResult' })

export type ClassifyResult = typeof ClassifyResultSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const ImageEmbeddingInputSchema = type({
  input: type(
    type(
      type(
        type(
          type(
            type('string').and(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ).or(
            type('string.url')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
              ),
          ),
        ).array(),
      ).and(type('1 <= unknown[] <= 32')),
    ).or(
      type('string').and(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ),
  ).or(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  ),
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
})
  .describe('LEGACY, DO NO LONGER UPDATE')
  .configure({ ref: 'ImageEmbeddingInput' })

export type ImageEmbeddingInput = typeof ImageEmbeddingInputSchema.infer

export const ModelInfoSchema = type({
  id: 'string',
  stats: type({}),
  'object?': "'model'",
  'owned_by?': "'infinity'",
  'created?': 'number.integer',
  'backend?': 'string',
  'capabilities?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
}).configure({ ref: 'ModelInfo' })

export type ModelInfo = typeof ModelInfoSchema.infer

export const OpenAIEmbeddingInputTextSchema = type({
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
  'dimensions?': 'number.integer',
  input: type(
    type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
        ),
      ).array(),
    ).and(type('1 <= unknown[] <= 2048')),
  ).or(
    type('string').narrow(
      (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
    ),
  ),
  'modality?': "'text'",
})
  .describe('helper')
  .configure({ ref: '_OpenAIEmbeddingInput_Text' })

export type OpenAIEmbeddingInputText = typeof OpenAIEmbeddingInputTextSchema.infer

export const OpenAIEmbeddingInputAudioSchema = type({
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
  'dimensions?': 'number.integer',
  input: type(
    type(
      type(
        type(
          type(
            type('string').and(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ).or(
            type('string.url')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
              ),
          ),
        ).array(),
      ).and(type('1 <= unknown[] <= 32')),
    ).or(
      type('string').and(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ),
  ).or(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  ),
  'modality?': "'audio'",
}).configure({ ref: 'OpenAIEmbeddingInput_Audio' })

export type OpenAIEmbeddingInputAudio = typeof OpenAIEmbeddingInputAudioSchema.infer

export const OpenAIEmbeddingInputImageSchema = type({
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
  'dimensions?': 'number.integer',
  input: type(
    type(
      type(
        type(
          type(
            type('string').and(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ).or(
            type('string.url')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
              ),
          ),
        ).array(),
      ).and(type('1 <= unknown[] <= 32')),
    ).or(
      type('string').and(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ),
  ).or(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  ),
  'modality?': "'image'",
}).configure({ ref: 'OpenAIEmbeddingInput_Image' })

export type OpenAIEmbeddingInputImage = typeof OpenAIEmbeddingInputImageSchema.infer

export const MultiModalOpenAIEmbeddingSchema = type(
  type(OpenAIEmbeddingInputTextSchema).or(OpenAIEmbeddingInputAudioSchema),
)
  .or(OpenAIEmbeddingInputImageSchema)
  .configure({ ref: 'MultiModalOpenAIEmbedding' })

export type MultiModalOpenAIEmbedding = typeof MultiModalOpenAIEmbeddingSchema.infer

export const EmbeddingObjectSchema = type({
  'object?': "'embedding'",
  embedding: 'number[] | File | number[][]',
  index: 'number.integer',
}).configure({ ref: '_EmbeddingObject' })

export type EmbeddingObject = typeof EmbeddingObjectSchema.infer

export const OpenAIEmbeddingResultSchema = type({
  'object?': "'list'",
  data: type(EmbeddingObjectSchema).array(),
  model: 'string',
  usage: UsageSchema,
  'id?': 'string',
  'created?': 'number.integer',
}).configure({ ref: 'OpenAIEmbeddingResult' })

export type OpenAIEmbeddingResult = typeof OpenAIEmbeddingResultSchema.infer

export const OpenAIModelInfoSchema = type({
  data: type(ModelInfoSchema).array(),
  'object?': 'string',
}).configure({ ref: 'OpenAIModelInfo' })

export type OpenAIModelInfo = typeof OpenAIModelInfoSchema.infer

export const ReRankObjectSchema = type({
  relevance_score: 'number',
  index: 'number.integer',
  'document?': 'string | null',
}).configure({ ref: '_ReRankObject' })

export type ReRankObject = typeof ReRankObjectSchema.infer

export const ReRankResultSchema = type({
  'object?': "'rerank'",
  results: type(ReRankObjectSchema).array(),
  model: 'string',
  usage: UsageSchema,
  'id?': 'string',
  'created?': 'number.integer',
})
  .describe('Following the Cohere protocol for Rerankers.')
  .configure({ ref: 'ReRankResult' })

export type ReRankResult = typeof ReRankResultSchema.infer

export const RerankInputSchema = type({
  query: type('string').narrow(
    (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
  ),
  documents: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 2048')),
  'return_documents?': 'boolean',
  'raw_scores?': 'boolean',
  'model?': 'string',
  'top_n?': 'number.integer > 0 | null',
})
  .describe('Input for reranking')
  .configure({ ref: 'RerankInput' })

export type RerankInput = typeof RerankInputSchema.infer
