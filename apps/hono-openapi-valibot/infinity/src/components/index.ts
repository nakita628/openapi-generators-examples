import * as v from 'valibot'

export const EmbeddingEncodingFormatSchema = v.pipe(
  v.picklist(['float', 'base64']),
  v.metadata({ ref: 'EmbeddingEncodingFormat' }),
)

export type EmbeddingEncodingFormat = v.InferOutput<typeof EmbeddingEncodingFormatSchema>

export const AudioEmbeddingInputSchema = v.pipe(
  v.pipe(
    v.object({
      input: v.union([
        v.pipe(
          v.array(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
                  ),
                ),
                v.metadata({
                  examples: [
                    'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
                  ],
                }),
              ),
              v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
            ]),
          ),
          v.minLength(1),
          v.maxLength(32),
        ),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ),
          v.metadata({
            examples: [
              'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
            ],
          }),
        ),
        v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      ]),
      model: v.optional(v.string(), 'default/not-specified'),
      encoding_format: v.optional(EmbeddingEncodingFormatSchema, 'float'),
      user: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('LEGACY, DO NO LONGER UPDATE'),
  ),
  v.metadata({ ref: 'AudioEmbeddingInput' }),
)

export type AudioEmbeddingInput = v.InferOutput<typeof AudioEmbeddingInputSchema>

export const ClassifyInputSchema = v.pipe(
  v.object({
    input: v.pipe(
      v.array(v.pipe(v.string(), v.maxCodePoints(122880))),
      v.minLength(1),
      v.maxLength(2048),
    ),
    model: v.optional(v.string(), 'default/not-specified'),
    raw_scores: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'ClassifyInput' }),
)

export type ClassifyInput = v.InferOutput<typeof ClassifyInputSchema>

export const ClassifyObjectSchema = v.pipe(
  v.object({ score: v.number(), label: v.string() }),
  v.metadata({ ref: '_ClassifyObject' }),
)

export type ClassifyObject = v.InferOutput<typeof ClassifyObjectSchema>

export const UsageSchema = v.pipe(
  v.object({
    prompt_tokens: v.pipe(v.number(), v.integer()),
    total_tokens: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: '_Usage' }),
)

export type Usage = v.InferOutput<typeof UsageSchema>

export const ClassifyResultSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.optional(v.literal('classify'), 'classify'),
      data: v.array(v.array(ClassifyObjectSchema)),
      model: v.string(),
      usage: UsageSchema,
      id: v.optional(v.string()),
      created: v.optional(v.pipe(v.number(), v.integer())),
    }),
    v.description('Result of classification.'),
  ),
  v.metadata({ ref: 'ClassifyResult' }),
)

export type ClassifyResult = v.InferOutput<typeof ClassifyResultSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    msg: v.string(),
    type: v.string(),
  }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const ImageEmbeddingInputSchema = v.pipe(
  v.pipe(
    v.object({
      input: v.union([
        v.pipe(
          v.array(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
                  ),
                ),
                v.metadata({
                  examples: [
                    'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
                  ],
                }),
              ),
              v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
            ]),
          ),
          v.minLength(1),
          v.maxLength(32),
        ),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ),
          v.metadata({
            examples: [
              'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
            ],
          }),
        ),
        v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      ]),
      model: v.optional(v.string(), 'default/not-specified'),
      encoding_format: v.optional(EmbeddingEncodingFormatSchema, 'float'),
      user: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('LEGACY, DO NO LONGER UPDATE'),
  ),
  v.metadata({ ref: 'ImageEmbeddingInput' }),
)

export type ImageEmbeddingInput = v.InferOutput<typeof ImageEmbeddingInputSchema>

export const ModelInfoSchema = v.pipe(
  v.object({
    id: v.string(),
    stats: v.object({}),
    object: v.optional(v.literal('model'), 'model'),
    owned_by: v.optional(v.literal('infinity'), 'infinity'),
    created: v.optional(v.pipe(v.number(), v.integer())),
    backend: v.optional(v.string(), ''),
    capabilities: v.optional(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      [],
    ),
  }),
  v.metadata({ ref: 'ModelInfo' }),
)

export type ModelInfo = v.InferOutput<typeof ModelInfoSchema>

export const OpenAIEmbeddingInputTextSchema = v.pipe(
  v.pipe(
    v.object({
      model: v.optional(v.string(), 'default/not-specified'),
      encoding_format: v.optional(EmbeddingEncodingFormatSchema, 'float'),
      user: v.optional(v.union([v.string(), v.null()])),
      dimensions: v.optional(v.pipe(v.number(), v.integer()), 0),
      input: v.union([
        v.pipe(
          v.array(v.pipe(v.string(), v.maxCodePoints(122880))),
          v.minLength(1),
          v.maxLength(2048),
        ),
        v.pipe(v.string(), v.maxCodePoints(122880)),
      ]),
      modality: v.optional(v.literal('text'), 'text'),
    }),
    v.description('helper'),
  ),
  v.metadata({ ref: '_OpenAIEmbeddingInput_Text' }),
)

export type OpenAIEmbeddingInputText = v.InferOutput<typeof OpenAIEmbeddingInputTextSchema>

export const OpenAIEmbeddingInputAudioSchema = v.pipe(
  v.object({
    model: v.optional(v.string(), 'default/not-specified'),
    encoding_format: v.optional(EmbeddingEncodingFormatSchema, 'float'),
    user: v.optional(v.union([v.string(), v.null()])),
    dimensions: v.optional(v.pipe(v.number(), v.integer()), 0),
    input: v.union([
      v.pipe(
        v.array(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
                ),
              ),
              v.metadata({
                examples: [
                  'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
                ],
              }),
            ),
            v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
          ]),
        ),
        v.minLength(1),
        v.maxLength(32),
      ),
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
          ),
        ),
        v.metadata({
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
      ),
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
    ]),
    modality: v.optional(v.literal('audio'), 'audio'),
  }),
  v.metadata({ ref: 'OpenAIEmbeddingInput_Audio' }),
)

export type OpenAIEmbeddingInputAudio = v.InferOutput<typeof OpenAIEmbeddingInputAudioSchema>

export const OpenAIEmbeddingInputImageSchema = v.pipe(
  v.object({
    model: v.optional(v.string(), 'default/not-specified'),
    encoding_format: v.optional(EmbeddingEncodingFormatSchema, 'float'),
    user: v.optional(v.union([v.string(), v.null()])),
    dimensions: v.optional(v.pipe(v.number(), v.integer()), 0),
    input: v.union([
      v.pipe(
        v.array(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
                ),
              ),
              v.metadata({
                examples: [
                  'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
                ],
              }),
            ),
            v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
          ]),
        ),
        v.minLength(1),
        v.maxLength(32),
      ),
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
          ),
        ),
        v.metadata({
          examples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
      ),
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
    ]),
    modality: v.optional(v.literal('image'), 'image'),
  }),
  v.metadata({ ref: 'OpenAIEmbeddingInput_Image' }),
)

export type OpenAIEmbeddingInputImage = v.InferOutput<typeof OpenAIEmbeddingInputImageSchema>

export const MultiModalOpenAIEmbeddingSchema = v.pipe(
  v.union([
    OpenAIEmbeddingInputTextSchema,
    OpenAIEmbeddingInputAudioSchema,
    OpenAIEmbeddingInputImageSchema,
  ]),
  v.metadata({ ref: 'MultiModalOpenAIEmbedding' }),
)

export type MultiModalOpenAIEmbedding = v.InferOutput<typeof MultiModalOpenAIEmbeddingSchema>

export const EmbeddingObjectSchema = v.pipe(
  v.object({
    object: v.optional(v.literal('embedding'), 'embedding'),
    embedding: v.union([v.array(v.number()), v.file(), v.array(v.array(v.number()))]),
    index: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: '_EmbeddingObject' }),
)

export type EmbeddingObject = v.InferOutput<typeof EmbeddingObjectSchema>

export const OpenAIEmbeddingResultSchema = v.pipe(
  v.object({
    object: v.optional(v.literal('list'), 'list'),
    data: v.array(EmbeddingObjectSchema),
    model: v.string(),
    usage: UsageSchema,
    id: v.optional(v.string()),
    created: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'OpenAIEmbeddingResult' }),
)

export type OpenAIEmbeddingResult = v.InferOutput<typeof OpenAIEmbeddingResultSchema>

export const OpenAIModelInfoSchema = v.pipe(
  v.object({ data: v.array(ModelInfoSchema), object: v.optional(v.string(), 'list') }),
  v.metadata({ ref: 'OpenAIModelInfo' }),
)

export type OpenAIModelInfo = v.InferOutput<typeof OpenAIModelInfoSchema>

export const ReRankObjectSchema = v.pipe(
  v.object({
    relevance_score: v.number(),
    index: v.pipe(v.number(), v.integer()),
    document: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: '_ReRankObject' }),
)

export type ReRankObject = v.InferOutput<typeof ReRankObjectSchema>

export const ReRankResultSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.optional(v.literal('rerank'), 'rerank'),
      results: v.array(ReRankObjectSchema),
      model: v.string(),
      usage: UsageSchema,
      id: v.optional(v.string()),
      created: v.optional(v.pipe(v.number(), v.integer())),
    }),
    v.description('Following the Cohere protocol for Rerankers.'),
  ),
  v.metadata({ ref: 'ReRankResult' }),
)

export type ReRankResult = v.InferOutput<typeof ReRankResultSchema>

export const RerankInputSchema = v.pipe(
  v.pipe(
    v.object({
      query: v.pipe(v.string(), v.maxCodePoints(122880)),
      documents: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(122880))),
        v.minLength(1),
        v.maxLength(2048),
      ),
      return_documents: v.optional(v.boolean(), false),
      raw_scores: v.optional(v.boolean(), false),
      model: v.optional(v.string(), 'default/not-specified'),
      top_n: v.optional(v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()])),
    }),
    v.description('Input for reranking'),
  ),
  v.metadata({ ref: 'RerankInput' }),
)

export type RerankInput = v.InferOutput<typeof RerankInputSchema>
