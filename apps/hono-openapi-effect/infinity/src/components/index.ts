import { Effect, Schema } from 'effect'

export const EmbeddingEncodingFormatSchema = Schema.Literals(['float', 'base64']).annotate({
  identifier: 'EmbeddingEncodingFormat',
})

export type EmbeddingEncodingFormat = Schema.Schema.Type<typeof EmbeddingEncodingFormatSchema>

export const AudioEmbeddingInputSchema = Schema.Struct({
  input: Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
          ),
        ).annotate({
          jsonSchemaExamples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 2083, {
            expected: 'a string of at most 2083 characters',
          }),
        ),
      ]),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(32)),
    Schema.String.check(
      Schema.isPattern(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ).annotate({
      jsonSchemaExamples: [
        'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
      ],
    }),
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ),
  ]),
  model: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default/not-specified'))),
  encoding_format: EmbeddingEncodingFormatSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('float')),
  ),
  user: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})
  .annotate({ description: 'LEGACY, DO NO LONGER UPDATE' })
  .annotate({ identifier: 'AudioEmbeddingInput' })

export type AudioEmbeddingInput = Schema.Schema.Type<typeof AudioEmbeddingInputSchema>

export const ClassifyInputSchema = Schema.Struct({
  input: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 122880, {
        expected: 'a string of at most 122880 characters',
      }),
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(2048)),
  model: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default/not-specified'))),
  raw_scores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'ClassifyInput' })

export type ClassifyInput = Schema.Schema.Type<typeof ClassifyInputSchema>

export const ClassifyObjectSchema = Schema.Struct({
  score: Schema.Number,
  label: Schema.String,
}).annotate({ identifier: '_ClassifyObject' })

export type ClassifyObject = Schema.Schema.Type<typeof ClassifyObjectSchema>

export const UsageSchema = Schema.Struct({
  prompt_tokens: Schema.Number.check(Schema.isInt()),
  total_tokens: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: '_Usage' })

export type Usage = Schema.Schema.Type<typeof UsageSchema>

export const ClassifyResultSchema = Schema.Struct({
  object: Schema.Literal('classify').pipe(Schema.withDecodingDefault(Effect.succeed('classify'))),
  data: Schema.Array(Schema.Array(ClassifyObjectSchema)),
  model: Schema.String,
  usage: UsageSchema,
  id: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'Result of classification.' })
  .annotate({ identifier: 'ClassifyResult' })

export type ClassifyResult = Schema.Schema.Type<typeof ClassifyResultSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const ImageEmbeddingInputSchema = Schema.Struct({
  input: Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
          ),
        ).annotate({
          jsonSchemaExamples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 2083, {
            expected: 'a string of at most 2083 characters',
          }),
        ),
      ]),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(32)),
    Schema.String.check(
      Schema.isPattern(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ).annotate({
      jsonSchemaExamples: [
        'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
      ],
    }),
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ),
  ]),
  model: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default/not-specified'))),
  encoding_format: EmbeddingEncodingFormatSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('float')),
  ),
  user: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})
  .annotate({ description: 'LEGACY, DO NO LONGER UPDATE' })
  .annotate({ identifier: 'ImageEmbeddingInput' })

export type ImageEmbeddingInput = Schema.Schema.Type<typeof ImageEmbeddingInputSchema>

export const ModelInfoSchema = Schema.Struct({
  id: Schema.String,
  stats: Schema.Struct({}),
  object: Schema.Literal('model').pipe(Schema.withDecodingDefault(Effect.succeed('model'))),
  owned_by: Schema.Literal('infinity').pipe(Schema.withDecodingDefault(Effect.succeed('infinity'))),
  created: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  backend: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  capabilities: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .pipe(Schema.withDecodingDefault(Effect.succeed([]))),
}).annotate({ identifier: 'ModelInfo' })

export type ModelInfo = Schema.Schema.Type<typeof ModelInfoSchema>

export const OpenAIEmbeddingInputTextSchema = Schema.Struct({
  model: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default/not-specified'))),
  encoding_format: EmbeddingEncodingFormatSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('float')),
  ),
  user: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  dimensions: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  input: Schema.Union([
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 122880, {
          expected: 'a string of at most 122880 characters',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(2048)),
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 122880, {
        expected: 'a string of at most 122880 characters',
      }),
    ),
  ]),
  modality: Schema.Literal('text').pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
})
  .annotate({ description: 'helper' })
  .annotate({ identifier: '_OpenAIEmbeddingInput_Text' })

export type OpenAIEmbeddingInputText = Schema.Schema.Type<typeof OpenAIEmbeddingInputTextSchema>

export const OpenAIEmbeddingInputAudioSchema = Schema.Struct({
  model: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default/not-specified'))),
  encoding_format: EmbeddingEncodingFormatSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('float')),
  ),
  user: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  dimensions: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  input: Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
          ),
        ).annotate({
          jsonSchemaExamples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 2083, {
            expected: 'a string of at most 2083 characters',
          }),
        ),
      ]),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(32)),
    Schema.String.check(
      Schema.isPattern(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ).annotate({
      jsonSchemaExamples: [
        'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
      ],
    }),
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ),
  ]),
  modality: Schema.Literal('audio').pipe(Schema.withDecodingDefault(Effect.succeed('audio'))),
}).annotate({ identifier: 'OpenAIEmbeddingInput_Audio' })

export type OpenAIEmbeddingInputAudio = Schema.Schema.Type<typeof OpenAIEmbeddingInputAudioSchema>

export const OpenAIEmbeddingInputImageSchema = Schema.Struct({
  model: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default/not-specified'))),
  encoding_format: EmbeddingEncodingFormatSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('float')),
  ),
  user: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  dimensions: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  input: Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
          ),
        ).annotate({
          jsonSchemaExamples: [
            'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
          ],
        }),
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 2083, {
            expected: 'a string of at most 2083 characters',
          }),
        ),
      ]),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(32)),
    Schema.String.check(
      Schema.isPattern(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ).annotate({
      jsonSchemaExamples: [
        'data:text/plain;charset=utf-8;base64,VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wZWQgb3ZlciB0aGUgbGF6eSBkb2cu',
      ],
    }),
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ),
  ]),
  modality: Schema.Literal('image').pipe(Schema.withDecodingDefault(Effect.succeed('image'))),
}).annotate({ identifier: 'OpenAIEmbeddingInput_Image' })

export type OpenAIEmbeddingInputImage = Schema.Schema.Type<typeof OpenAIEmbeddingInputImageSchema>

export const MultiModalOpenAIEmbeddingSchema = Schema.Union([
  OpenAIEmbeddingInputTextSchema,
  OpenAIEmbeddingInputAudioSchema,
  OpenAIEmbeddingInputImageSchema,
]).annotate({ identifier: 'MultiModalOpenAIEmbedding' })

export type MultiModalOpenAIEmbedding = Schema.Schema.Type<typeof MultiModalOpenAIEmbeddingSchema>

export const EmbeddingObjectSchema = Schema.Struct({
  object: Schema.Literal('embedding').pipe(Schema.withDecodingDefault(Effect.succeed('embedding'))),
  embedding: Schema.Union([
    Schema.Array(Schema.Number),
    Schema.instanceOf(File),
    Schema.Array(Schema.Array(Schema.Number)),
  ]),
  index: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: '_EmbeddingObject' })

export type EmbeddingObject = Schema.Schema.Type<typeof EmbeddingObjectSchema>

export const OpenAIEmbeddingResultSchema = Schema.Struct({
  object: Schema.Literal('list').pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
  data: Schema.Array(EmbeddingObjectSchema),
  model: Schema.String,
  usage: UsageSchema,
  id: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'OpenAIEmbeddingResult' })

export type OpenAIEmbeddingResult = Schema.Schema.Type<typeof OpenAIEmbeddingResultSchema>

export const OpenAIModelInfoSchema = Schema.Struct({
  data: Schema.Array(ModelInfoSchema),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
}).annotate({ identifier: 'OpenAIModelInfo' })

export type OpenAIModelInfo = Schema.Schema.Type<typeof OpenAIModelInfoSchema>

export const ReRankObjectSchema = Schema.Struct({
  relevance_score: Schema.Number,
  index: Schema.Number.check(Schema.isInt()),
  document: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ identifier: '_ReRankObject' })

export type ReRankObject = Schema.Schema.Type<typeof ReRankObjectSchema>

export const ReRankResultSchema = Schema.Struct({
  object: Schema.Literal('rerank').pipe(Schema.withDecodingDefault(Effect.succeed('rerank'))),
  results: Schema.Array(ReRankObjectSchema),
  model: Schema.String,
  usage: UsageSchema,
  id: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'Following the Cohere protocol for Rerankers.' })
  .annotate({ identifier: 'ReRankResult' })

export type ReRankResult = Schema.Schema.Type<typeof ReRankResultSchema>

export const RerankInputSchema = Schema.Struct({
  query: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 122880, {
      expected: 'a string of at most 122880 characters',
    }),
  ),
  documents: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 122880, {
        expected: 'a string of at most 122880 characters',
      }),
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(2048)),
  return_documents: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  raw_scores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  model: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default/not-specified'))),
  top_n: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)), Schema.Null]),
  ),
})
  .annotate({ description: 'Input for reranking' })
  .annotate({ identifier: 'RerankInput' })

export type RerankInput = Schema.Schema.Type<typeof RerankInputSchema>
