import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const InputImageSchema = Schema.StructWithRest(
  Schema.Struct({
    base64: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id_pic: Schema.optionalKey(Schema.NullOr(Schema.String)),
    svg_anim: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url_source: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['base64', 'id_pic', 'svg_anim', 'url_source'].includes(key)),
  ),
)

export type InputImage = Schema.Schema.Type<typeof InputImageSchema>

export const SearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    base64: Schema.optionalKey(Schema.NullOr(Schema.String)),
    group: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    guid: Schema.optionalKey(Schema.NullOr(Schema.String)),
    index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexDB: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['base64', 'group', 'guid', 'index', 'indexDB', 'score', 'url'].includes(key),
    ),
  ),
)

export type SearchItem = Schema.Schema.Type<typeof SearchItemSchema>

export const SearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    demo: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    face_per_sec: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ readOnly: true }),
    ),
    freeRam: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    images_in_bundle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(SearchItemSchema))),
    max_score: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
    performance: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    searchedFaces: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    tookSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    tookSecondsDownload: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    tookSecondsQueue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'demo',
        'face_per_sec',
        'freeRam',
        'images_in_bundle',
        'items',
        'max_score',
        'performance',
        'searchedFaces',
        'tookSeconds',
        'tookSecondsDownload',
        'tookSecondsQueue',
      ].includes(key),
    ),
  ),
)

export type SearchResults = Schema.Schema.Type<typeof SearchResultsSchema>

export const BrowserJsonResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    error: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id_search: Schema.optionalKey(Schema.NullOr(Schema.String)),
    input: Schema.optionalKey(Schema.NullOr(Schema.Array(InputImageSchema))),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    output: Schema.optionalKey(SearchResultsSchema),
    progress: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['code', 'error', 'id_search', 'input', 'message', 'output', 'progress'].includes(key),
    ),
  ),
)

export type BrowserJsonResponse = Schema.Schema.Type<typeof BrowserJsonResponseSchema>

export const InfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    faces: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        jsonSchemaExamples: [212417831],
      }),
    ),
    has_credits_to_search: Schema.optionalKey(
      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
    ),
    is_online: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    remaining_credits: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [12987] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['faces', 'has_credits_to_search', 'is_online', 'remaining_credits'].includes(key),
    ),
  ),
)

export type InfoResponse = Schema.Schema.Type<typeof InfoResponseSchema>

export const SearchDataSchema = Schema.StructWithRest(
  Schema.Struct({
    demo: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'true = searches only the first 100,000 faces, good for testing/debugging',
        jsonSchemaExamples: [false],
      }),
    ),
    id_captcha: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'captcha is not used',
        jsonSchemaExamples: [null],
      }),
    ),
    id_search: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '',
        jsonSchemaExamples: ['3vdi8t-s_8DAAA7D5E784616'],
      }),
    ),
    status_only: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: "true = don't submit a new search",
        jsonSchemaExamples: [false],
      }),
    ),
    with_progress: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'true = return imediately with a progress. False waits until search is finished.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['demo', 'id_captcha', 'id_search', 'status_only', 'with_progress'].includes(key),
    ),
  ),
)

export type SearchData = Schema.Schema.Type<typeof SearchDataSchema>

export const BearerSecurityScheme = {
  description: 'Put **_ONLY_** your JWT Bearer token on textbox below!',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const postApiDeletePicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_search: Schema.optionalKey(Schema.String),
      id_pic: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BrowserJsonResponseSchema),
})

export const postApiInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InfoResponseSchema),
})

export const postApiSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SearchDataSchema),
  response: Schema.toStandardSchemaV1(BrowserJsonResponseSchema),
})

export const postApiUploadPicHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_search: Schema.optionalKey(Schema.String),
      images: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BrowserJsonResponseSchema),
})
