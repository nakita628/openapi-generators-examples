import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AgeRestrictionDtoSchema = Schema.Struct({
  age: Schema.Number.check(Schema.isInt32()),
  restriction: Schema.Literals(['ALLOW_ONLY', 'EXCLUDE']),
})

export type AgeRestrictionDto = Schema.Schema.Type<typeof AgeRestrictionDtoSchema>

export const AgeRestrictionUpdateDtoSchema = Schema.Struct({
  age: Schema.Number.check(Schema.isInt32()),
  restriction: Schema.Literals(['ALLOW_ONLY', 'EXCLUDE', 'NONE']),
})

export type AgeRestrictionUpdateDto = Schema.Schema.Type<typeof AgeRestrictionUpdateDtoSchema>

export const AlternateTitleDtoSchema = Schema.Struct({ label: Schema.String, title: Schema.String })

export type AlternateTitleDto = Schema.Schema.Type<typeof AlternateTitleDtoSchema>

export const AlternateTitleUpdateDtoSchema = Schema.Struct({
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type AlternateTitleUpdateDto = Schema.Schema.Type<typeof AlternateTitleUpdateDtoSchema>

export const ApiKeyDtoSchema = Schema.Struct({
  comment: Schema.String,
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String,
  key: Schema.String,
  lastModifiedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  userId: Schema.String,
})

export type ApiKeyDto = Schema.Schema.Type<typeof ApiKeyDtoSchema>

export const ApiKeyRequestDtoSchema = Schema.Struct({
  comment: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type ApiKeyRequestDto = Schema.Schema.Type<typeof ApiKeyRequestDtoSchema>

export const AuthenticationActivityDtoSchema = Schema.Struct({
  apiKeyComment: Schema.optionalKey(Schema.String),
  apiKeyId: Schema.optionalKey(Schema.String),
  dateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  success: Schema.Boolean,
  userAgent: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
})

export type AuthenticationActivityDto = Schema.Schema.Type<typeof AuthenticationActivityDtoSchema>

export const AuthorDtoSchema = Schema.Struct({ name: Schema.String, role: Schema.String })

export type AuthorDto = Schema.Schema.Type<typeof AuthorDtoSchema>

export const AuthorUpdateDtoSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  role: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type AuthorUpdateDto = Schema.Schema.Type<typeof AuthorUpdateDtoSchema>

export const MediaDtoSchema = Schema.Struct({
  comment: Schema.String,
  epubDivinaCompatible: Schema.Boolean,
  epubIsKepub: Schema.Boolean,
  mediaProfile: Schema.String,
  mediaType: Schema.String,
  pagesCount: Schema.Number.check(Schema.isInt32()),
  status: Schema.String,
})

export type MediaDto = Schema.Schema.Type<typeof MediaDtoSchema>

export const WebLinkDtoSchema = Schema.Struct({ label: Schema.String, url: Schema.String })

export type WebLinkDto = Schema.Schema.Type<typeof WebLinkDtoSchema>

export const NotableEntityDtoSchema = Schema.Struct({ kind: Schema.String, name: Schema.String })

export type NotableEntityDto = Schema.Schema.Type<typeof NotableEntityDtoSchema>

export const BookMetadataDtoSchema = Schema.Struct({
  authors: Schema.Array(AuthorDtoSchema),
  authorsLock: Schema.Boolean,
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  isbn: Schema.String,
  isbnLock: Schema.Boolean,
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  links: Schema.Array(WebLinkDtoSchema),
  linksLock: Schema.Boolean,
  notableEntities: Schema.Array(NotableEntityDtoSchema),
  notableEntitiesLock: Schema.Boolean,
  number: Schema.String,
  numberLock: Schema.Boolean,
  numberSort: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  numberSortLock: Schema.Boolean,
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  releaseDateLock: Schema.Boolean,
  summary: Schema.String,
  summaryLock: Schema.Boolean,
  tags: Schema.Array(Schema.String).check(Schema.isUnique()),
  tagsLock: Schema.Boolean,
  title: Schema.String,
  titleLock: Schema.Boolean,
})

export type BookMetadataDto = Schema.Schema.Type<typeof BookMetadataDtoSchema>

export const ReadProgressDtoSchema = Schema.Struct({
  completed: Schema.Boolean,
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deviceId: Schema.String,
  deviceName: Schema.String,
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  page: Schema.Number.check(Schema.isInt32()),
  readDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ReadProgressDto = Schema.Schema.Type<typeof ReadProgressDtoSchema>

export const BookDtoSchema = Schema.Struct({
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted: Schema.Boolean,
  fileHash: Schema.String,
  fileLastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String,
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  libraryId: Schema.String,
  media: MediaDtoSchema,
  metadata: BookMetadataDtoSchema,
  name: Schema.String,
  number: Schema.Number.check(Schema.isInt32()),
  oneshot: Schema.Boolean,
  readProgress: Schema.optionalKey(ReadProgressDtoSchema),
  seriesId: Schema.String,
  seriesTitle: Schema.String,
  size: Schema.String,
  sizeBytes: Schema.Union([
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
  url: Schema.String,
})

export type BookDto = Schema.Schema.Type<typeof BookDtoSchema>

export const BookImportDtoSchema = Schema.Struct({
  destinationName: Schema.optionalKey(Schema.String),
  seriesId: Schema.String,
  sourceFile: Schema.String,
  upgradeBookId: Schema.optionalKey(Schema.String),
})

export type BookImportDto = Schema.Schema.Type<typeof BookImportDtoSchema>

export const BookImportBatchDtoSchema = Schema.Struct({
  books: Schema.Array(BookImportDtoSchema),
  copyMode: Schema.Literals(['MOVE', 'COPY', 'HARDLINK']),
})

export type BookImportBatchDto = Schema.Schema.Type<typeof BookImportBatchDtoSchema>

export const BookMetadataAggregationDtoSchema = Schema.Struct({
  authors: Schema.Array(AuthorDtoSchema),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  notableEntities: Schema.Array(NotableEntityDtoSchema),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  summary: Schema.String,
  summaryNumber: Schema.String,
  tags: Schema.Array(Schema.String).check(Schema.isUnique()),
})

export type BookMetadataAggregationDto = Schema.Schema.Type<typeof BookMetadataAggregationDtoSchema>

export const WebLinkUpdateDtoSchema = Schema.Struct({
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  url: Schema.optionalKey(Schema.String),
})

export type WebLinkUpdateDto = Schema.Schema.Type<typeof WebLinkUpdateDtoSchema>

export const NotableEntityUpdateDtoSchema = Schema.Struct({
  kind: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type NotableEntityUpdateDto = Schema.Schema.Type<typeof NotableEntityUpdateDtoSchema>

export const BookMetadataUpdateDtoSchema = Schema.Struct({
  authors: Schema.optionalKey(Schema.Array(AuthorUpdateDtoSchema)),
  authorsLock: Schema.optionalKey(Schema.Boolean),
  isbn: Schema.optionalKey(Schema.String),
  isbnLock: Schema.optionalKey(Schema.Boolean),
  links: Schema.optionalKey(Schema.Array(WebLinkUpdateDtoSchema)),
  linksLock: Schema.optionalKey(Schema.Boolean),
  notableEntities: Schema.optionalKey(Schema.Array(NotableEntityUpdateDtoSchema)),
  notableEntitiesLock: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.String),
  numberLock: Schema.optionalKey(Schema.Boolean),
  numberSort: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  numberSortLock: Schema.optionalKey(Schema.Boolean),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  releaseDateLock: Schema.optionalKey(Schema.Boolean),
  summary: Schema.optionalKey(Schema.String),
  summaryLock: Schema.optionalKey(Schema.Boolean),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  tagsLock: Schema.optionalKey(Schema.Boolean),
  title: Schema.optionalKey(Schema.String),
  titleLock: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
})

export type BookMetadataUpdateDto = Schema.Schema.Type<typeof BookMetadataUpdateDtoSchema>

export const SearchOperatorIsSchema = Schema.Struct({ value: Schema.Unknown })

export type SearchOperatorIs = Schema.Schema.Type<typeof SearchOperatorIsSchema>

export const SearchOperatorIsNotSchema = Schema.Struct({ value: Schema.Unknown })

export type SearchOperatorIsNot = Schema.Schema.Type<typeof SearchOperatorIsNotSchema>

export const SearchOperatorEqualityStringSchema = Schema.Union([
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorEqualityString = Schema.Schema.Type<
  typeof SearchOperatorEqualityStringSchema
>

export const SearchConditionLibraryIdSchema = Schema.Struct({
  libraryId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionLibraryId = Schema.Schema.Type<typeof SearchConditionLibraryIdSchema>

export const SearchConditionReadListIdSchema = Schema.Struct({
  readListId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionReadListId = Schema.Schema.Type<typeof SearchConditionReadListIdSchema>

export const SearchConditionSeriesIdSchema = Schema.Struct({
  seriesId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionSeriesId = Schema.Schema.Type<typeof SearchConditionSeriesIdSchema>

type SearchOperatorBooleanType =
  | Schema.Schema.Type<typeof SearchOperatorIsTrueSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsFalseSchema>

export const SearchOperatorBooleanSchema: Schema.Codec<SearchOperatorBooleanType, unknown> =
  Schema.Union([
    (() => {
      const M0 = Schema.suspend(() => SearchOperatorIsTrueSchema)
      const M1 = Schema.Struct({ operator: Schema.Literal('isTrue') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    (() => {
      const M0 = Schema.suspend(() => SearchOperatorIsFalseSchema)
      const M1 = Schema.Struct({ operator: Schema.Literal('isFalse') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ])

export type SearchOperatorBoolean = Schema.Schema.Type<typeof SearchOperatorBooleanSchema>

type SearchOperatorIsTrueType = Schema.Schema.Type<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsTrueSchema: Schema.Codec<SearchOperatorIsTrueType, unknown> =
  Schema.suspend(() => SearchOperatorBooleanSchema)

export type SearchOperatorIsTrue = Schema.Schema.Type<typeof SearchOperatorIsTrueSchema>

type SearchOperatorIsFalseType = Schema.Schema.Type<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsFalseSchema: Schema.Codec<SearchOperatorIsFalseType, unknown> =
  Schema.suspend(() => SearchOperatorBooleanSchema)

export type SearchOperatorIsFalse = Schema.Schema.Type<typeof SearchOperatorIsFalseSchema>

export const SearchConditionDeletedSchema = Schema.Struct({ deleted: SearchOperatorBooleanSchema })

export type SearchConditionDeleted = Schema.Schema.Type<typeof SearchConditionDeletedSchema>

export const SearchConditionOneShotSchema = Schema.Struct({ oneShot: SearchOperatorBooleanSchema })

export type SearchConditionOneShot = Schema.Schema.Type<typeof SearchConditionOneShotSchema>

export const SearchOperatorBeginsWithSchema = Schema.Struct({ value: Schema.String })

export type SearchOperatorBeginsWith = Schema.Schema.Type<typeof SearchOperatorBeginsWithSchema>

export const SearchOperatorDoesNotBeginWithSchema = Schema.Struct({ value: Schema.String })

export type SearchOperatorDoesNotBeginWith = Schema.Schema.Type<
  typeof SearchOperatorDoesNotBeginWithSchema
>

export const SearchOperatorContainsSchema = Schema.Struct({ value: Schema.String })

export type SearchOperatorContains = Schema.Schema.Type<typeof SearchOperatorContainsSchema>

export const SearchOperatorDoesNotContainSchema = Schema.Struct({ value: Schema.String })

export type SearchOperatorDoesNotContain = Schema.Schema.Type<
  typeof SearchOperatorDoesNotContainSchema
>

export const SearchOperatorEndsWithSchema = Schema.Struct({ value: Schema.String })

export type SearchOperatorEndsWith = Schema.Schema.Type<typeof SearchOperatorEndsWithSchema>

export const SearchOperatorDoesNotEndWithSchema = Schema.Struct({ value: Schema.String })

export type SearchOperatorDoesNotEndWith = Schema.Schema.Type<
  typeof SearchOperatorDoesNotEndWithSchema
>

export const SearchOperatorStringSchema = Schema.Union([
  (() => {
    const M0 = SearchOperatorBeginsWithSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('beginsWith') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorDoesNotBeginWithSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('doesNotBeginWith') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorContainsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('contains') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorDoesNotContainSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('doesNotContain') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorEndsWithSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('endsWith') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorDoesNotEndWithSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('doesNotEndWith') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorString = Schema.Schema.Type<typeof SearchOperatorStringSchema>

export const SearchConditionTitleSchema = Schema.Struct({ title: SearchOperatorStringSchema })

export type SearchConditionTitle = Schema.Schema.Type<typeof SearchConditionTitleSchema>

export const SearchOperatorBeforeSchema = Schema.Struct({
  dateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SearchOperatorBefore = Schema.Schema.Type<typeof SearchOperatorBeforeSchema>

export const SearchOperatorAfterSchema = Schema.Struct({
  dateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SearchOperatorAfter = Schema.Schema.Type<typeof SearchOperatorAfterSchema>

export const SearchOperatorIsInTheLastSchema = Schema.Struct({ duration: Schema.String })

export type SearchOperatorIsInTheLast = Schema.Schema.Type<typeof SearchOperatorIsInTheLastSchema>

export const SearchOperatorIsNotInTheLastSchema = Schema.Struct({ duration: Schema.String })

export type SearchOperatorIsNotInTheLast = Schema.Schema.Type<
  typeof SearchOperatorIsNotInTheLastSchema
>

type SearchOperatorDateType =
  | Schema.Schema.Type<typeof SearchOperatorBeforeSchema>
  | Schema.Schema.Type<typeof SearchOperatorAfterSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsInTheLastSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsNotInTheLastSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsNullSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsNotNullSchema>

export const SearchOperatorDateSchema: Schema.Codec<SearchOperatorDateType, unknown> = Schema.Union(
  [
    (() => {
      const M0 = SearchOperatorBeforeSchema
      const M1 = Schema.Struct({ operator: Schema.Literal('before') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    (() => {
      const M0 = SearchOperatorAfterSchema
      const M1 = Schema.Struct({ operator: Schema.Literal('after') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    (() => {
      const M0 = SearchOperatorIsInTheLastSchema
      const M1 = Schema.Struct({ operator: Schema.Literal('isInTheLast') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    (() => {
      const M0 = SearchOperatorIsNotInTheLastSchema
      const M1 = Schema.Struct({ operator: Schema.Literal('isNotInTheLast') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    (() => {
      const M0 = Schema.suspend(() => SearchOperatorIsNullSchema)
      const M1 = Schema.Struct({ operator: Schema.Literal('isNull') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    (() => {
      const M0 = Schema.suspend(() => SearchOperatorIsNotNullSchema)
      const M1 = Schema.Struct({ operator: Schema.Literal('isNotNull') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ],
)

export type SearchOperatorDate = Schema.Schema.Type<typeof SearchOperatorDateSchema>

type SearchOperatorIsNullType = Schema.Schema.Type<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNullSchema: Schema.Codec<SearchOperatorIsNullType, unknown> =
  Schema.suspend(() => SearchOperatorDateSchema)

export type SearchOperatorIsNull = Schema.Schema.Type<typeof SearchOperatorIsNullSchema>

type SearchOperatorIsNotNullType = Schema.Schema.Type<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNotNullSchema: Schema.Codec<SearchOperatorIsNotNullType, unknown> =
  Schema.suspend(() => SearchOperatorDateSchema)

export type SearchOperatorIsNotNull = Schema.Schema.Type<typeof SearchOperatorIsNotNullSchema>

export const SearchConditionReleaseDateSchema = Schema.Struct({
  releaseDate: SearchOperatorDateSchema,
})

export type SearchConditionReleaseDate = Schema.Schema.Type<typeof SearchConditionReleaseDateSchema>

export const SearchOperatorGreaterThanSchema = Schema.Struct({ value: Schema.Unknown })

export type SearchOperatorGreaterThan = Schema.Schema.Type<typeof SearchOperatorGreaterThanSchema>

export const SearchOperatorLessThanSchema = Schema.Struct({ value: Schema.Unknown })

export type SearchOperatorLessThan = Schema.Schema.Type<typeof SearchOperatorLessThanSchema>

type SearchOperatorEqualityNullableStringType =
  | Schema.Schema.Type<typeof SearchOperatorIsSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsNotSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsNullTSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsNotNullTSchema>

export const SearchOperatorEqualityNullableStringSchema: Schema.Codec<
  SearchOperatorEqualityNullableStringType,
  unknown
> = Schema.Union([
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => SearchOperatorIsNullTSchema)
    const M1 = Schema.Struct({ operator: Schema.Literal('isNull') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => SearchOperatorIsNotNullTSchema)
    const M1 = Schema.Struct({ operator: Schema.Literal('isNotNull') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorEqualityNullableString = Schema.Schema.Type<
  typeof SearchOperatorEqualityNullableStringSchema
>

type SearchOperatorIsNullTType = Schema.Schema.Type<
  typeof SearchOperatorNumericNullableIntegerSchema
> &
  Schema.Schema.Type<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNullTSchema: Schema.Codec<SearchOperatorIsNullTType, unknown> =
  (() => {
    const M0 = Schema.suspend(() => SearchOperatorNumericNullableIntegerSchema)
    const M1 = Schema.suspend(() => SearchOperatorEqualityNullableStringSchema)
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })()

export type SearchOperatorIsNullT = Schema.Schema.Type<typeof SearchOperatorIsNullTSchema>

type SearchOperatorNumericNullableIntegerType =
  | Schema.Schema.Type<typeof SearchOperatorGreaterThanSchema>
  | Schema.Schema.Type<typeof SearchOperatorLessThanSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsNullTSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsNotNullTSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsSchema>
  | Schema.Schema.Type<typeof SearchOperatorIsNotSchema>

export const SearchOperatorNumericNullableIntegerSchema: Schema.Codec<
  SearchOperatorNumericNullableIntegerType,
  unknown
> = Schema.Union([
  (() => {
    const M0 = SearchOperatorGreaterThanSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('greaterThan') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorLessThanSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('lessThan') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => SearchOperatorIsNullTSchema)
    const M1 = Schema.Struct({ operator: Schema.Literal('isNull') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => SearchOperatorIsNotNullTSchema)
    const M1 = Schema.Struct({ operator: Schema.Literal('isNotNull') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorNumericNullableInteger = Schema.Schema.Type<
  typeof SearchOperatorNumericNullableIntegerSchema
>

type SearchOperatorIsNotNullTType = Schema.Schema.Type<
  typeof SearchOperatorNumericNullableIntegerSchema
> &
  Schema.Schema.Type<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNotNullTSchema: Schema.Codec<SearchOperatorIsNotNullTType, unknown> =
  (() => {
    const M0 = Schema.suspend(() => SearchOperatorNumericNullableIntegerSchema)
    const M1 = Schema.suspend(() => SearchOperatorEqualityNullableStringSchema)
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })()

export type SearchOperatorIsNotNullT = Schema.Schema.Type<typeof SearchOperatorIsNotNullTSchema>

export const SearchConditionTagSchema = Schema.Struct({
  tag: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionTag = Schema.Schema.Type<typeof SearchConditionTagSchema>

export const SearchOperatorNumericTFloatSchema = Schema.Union([
  (() => {
    const M0 = SearchOperatorGreaterThanSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('greaterThan') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorLessThanSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('lessThan') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorNumericTFloat = Schema.Schema.Type<
  typeof SearchOperatorNumericTFloatSchema
>

export const SearchConditionNumberSortSchema = Schema.Struct({
  numberSort: SearchOperatorNumericTFloatSchema,
})

export type SearchConditionNumberSort = Schema.Schema.Type<typeof SearchConditionNumberSortSchema>

export const SearchOperatorEqualityReadStatusSchema = Schema.Union([
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorEqualityReadStatus = Schema.Schema.Type<
  typeof SearchOperatorEqualityReadStatusSchema
>

export const SearchConditionReadStatusSchema = Schema.Struct({
  readStatus: SearchOperatorEqualityReadStatusSchema,
})

export type SearchConditionReadStatus = Schema.Schema.Type<typeof SearchConditionReadStatusSchema>

export const SearchOperatorEqualityStatusSchema = Schema.Union([
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorEqualityStatus = Schema.Schema.Type<
  typeof SearchOperatorEqualityStatusSchema
>

export const SearchConditionMediaStatusSchema = Schema.Struct({
  mediaStatus: SearchOperatorEqualityStatusSchema,
})

export type SearchConditionMediaStatus = Schema.Schema.Type<typeof SearchConditionMediaStatusSchema>

export const SearchOperatorEqualityMediaProfileSchema = Schema.Union([
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorEqualityMediaProfile = Schema.Schema.Type<
  typeof SearchOperatorEqualityMediaProfileSchema
>

export const SearchConditionMediaProfileSchema = Schema.Struct({
  mediaProfile: SearchOperatorEqualityMediaProfileSchema,
})

export type SearchConditionMediaProfile = Schema.Schema.Type<
  typeof SearchConditionMediaProfileSchema
>

export const SearchOperatorEqualityAuthorMatchSchema = Schema.Union([
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorEqualityAuthorMatch = Schema.Schema.Type<
  typeof SearchOperatorEqualityAuthorMatchSchema
>

export const SearchConditionAuthorSchema = Schema.Struct({
  author: SearchOperatorEqualityAuthorMatchSchema,
})

export type SearchConditionAuthor = Schema.Schema.Type<typeof SearchConditionAuthorSchema>

export const SearchOperatorEqualityNotableEntityMatchSchema = Schema.Union([
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorEqualityNotableEntityMatch = Schema.Schema.Type<
  typeof SearchOperatorEqualityNotableEntityMatchSchema
>

export const SearchConditionNotableEntitySchema = Schema.Struct({
  notableEntity: SearchOperatorEqualityNotableEntityMatchSchema,
})

export type SearchConditionNotableEntity = Schema.Schema.Type<
  typeof SearchConditionNotableEntitySchema
>

export const SearchOperatorEqualityPosterMatchSchema = Schema.Union([
  (() => {
    const M0 = SearchOperatorIsSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('is') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchOperatorIsNotSchema
    const M1 = Schema.Struct({ operator: Schema.Literal('isNot') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SearchOperatorEqualityPosterMatch = Schema.Schema.Type<
  typeof SearchOperatorEqualityPosterMatchSchema
>

export const SearchConditionPosterSchema = Schema.Struct({
  poster: SearchOperatorEqualityPosterMatchSchema,
})

export type SearchConditionPoster = Schema.Schema.Type<typeof SearchConditionPosterSchema>

type SearchConditionBookType =
  | Schema.Schema.Type<typeof SearchConditionAnyOfBookSchema>
  | Schema.Schema.Type<typeof SearchConditionAllOfBookSchema>
  | Schema.Schema.Type<typeof SearchConditionLibraryIdSchema>
  | Schema.Schema.Type<typeof SearchConditionReadListIdSchema>
  | Schema.Schema.Type<typeof SearchConditionSeriesIdSchema>
  | Schema.Schema.Type<typeof SearchConditionDeletedSchema>
  | Schema.Schema.Type<typeof SearchConditionOneShotSchema>
  | Schema.Schema.Type<typeof SearchConditionTitleSchema>
  | Schema.Schema.Type<typeof SearchConditionReleaseDateSchema>
  | Schema.Schema.Type<typeof SearchConditionTagSchema>
  | Schema.Schema.Type<typeof SearchConditionNumberSortSchema>
  | Schema.Schema.Type<typeof SearchConditionReadStatusSchema>
  | Schema.Schema.Type<typeof SearchConditionMediaStatusSchema>
  | Schema.Schema.Type<typeof SearchConditionMediaProfileSchema>
  | Schema.Schema.Type<typeof SearchConditionAuthorSchema>
  | Schema.Schema.Type<typeof SearchConditionNotableEntitySchema>
  | Schema.Schema.Type<typeof SearchConditionPosterSchema>

export const SearchConditionBookSchema: Schema.Codec<SearchConditionBookType, unknown> =
  Schema.Union([
    Schema.suspend(() => SearchConditionAnyOfBookSchema),
    Schema.suspend(() => SearchConditionAllOfBookSchema),
    SearchConditionLibraryIdSchema,
    SearchConditionReadListIdSchema,
    SearchConditionSeriesIdSchema,
    SearchConditionDeletedSchema,
    SearchConditionOneShotSchema,
    SearchConditionTitleSchema,
    SearchConditionReleaseDateSchema,
    SearchConditionTagSchema,
    SearchConditionNumberSortSchema,
    SearchConditionReadStatusSchema,
    SearchConditionMediaStatusSchema,
    SearchConditionMediaProfileSchema,
    SearchConditionAuthorSchema,
    SearchConditionNotableEntitySchema,
    SearchConditionPosterSchema,
  ])

export type SearchConditionBook = Schema.Schema.Type<typeof SearchConditionBookSchema>

type SearchConditionAnyOfBookType = {
  anyOf: readonly Schema.Schema.Type<typeof SearchConditionBookSchema>[]
}

export const SearchConditionAnyOfBookSchema: Schema.Codec<SearchConditionAnyOfBookType, unknown> =
  Schema.Struct({ anyOf: Schema.Array(Schema.suspend(() => SearchConditionBookSchema)) })

export type SearchConditionAnyOfBook = Schema.Schema.Type<typeof SearchConditionAnyOfBookSchema>

type SearchConditionAllOfBookType = {
  allOf: readonly Schema.Schema.Type<typeof SearchConditionBookSchema>[]
}

export const SearchConditionAllOfBookSchema: Schema.Codec<SearchConditionAllOfBookType, unknown> =
  Schema.Struct({ allOf: Schema.Array(Schema.suspend(() => SearchConditionBookSchema)) })

export type SearchConditionAllOfBook = Schema.Schema.Type<typeof SearchConditionAllOfBookSchema>

export const BookSearchSchema = Schema.Struct({
  condition: Schema.optionalKey(SearchConditionBookSchema),
  fullTextSearch: Schema.optionalKey(Schema.String),
})

export type BookSearch = Schema.Schema.Type<typeof BookSearchSchema>

export const ClaimStatusSchema = Schema.Struct({ isClaimed: Schema.Boolean })

export type ClaimStatus = Schema.Schema.Type<typeof ClaimStatusSchema>

export const ClientSettingDtoSchema = Schema.Struct({
  allowUnauthorized: Schema.optionalKey(Schema.Boolean),
  value: Schema.String,
})

export type ClientSettingDto = Schema.Schema.Type<typeof ClientSettingDtoSchema>

export const ClientSettingGlobalUpdateDtoSchema = Schema.Struct({
  allowUnauthorized: Schema.Boolean,
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type ClientSettingGlobalUpdateDto = Schema.Schema.Type<
  typeof ClientSettingGlobalUpdateDtoSchema
>

export const ClientSettingUserUpdateDtoSchema = Schema.Struct({
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type ClientSettingUserUpdateDto = Schema.Schema.Type<typeof ClientSettingUserUpdateDtoSchema>

export const CollectionCreationDtoSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  ordered: Schema.Boolean,
  seriesIds: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
})

export type CollectionCreationDto = Schema.Schema.Type<typeof CollectionCreationDtoSchema>

export const CollectionDtoSchema = Schema.Struct({
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  filtered: Schema.Boolean,
  id: Schema.String,
  lastModifiedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: Schema.String,
  ordered: Schema.Boolean,
  seriesIds: Schema.Array(Schema.String),
})

export type CollectionDto = Schema.Schema.Type<typeof CollectionDtoSchema>

export const CollectionUpdateDtoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  ordered: Schema.optionalKey(Schema.Boolean),
  seriesIds: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type CollectionUpdateDto = Schema.Schema.Type<typeof CollectionUpdateDtoSchema>

export const PathDtoSchema = Schema.Struct({
  name: Schema.String,
  path: Schema.String,
  type: Schema.String,
})

export type PathDto = Schema.Schema.Type<typeof PathDtoSchema>

export const DirectoryListingDtoSchema = Schema.Struct({
  directories: Schema.Array(PathDtoSchema),
  files: Schema.Array(PathDtoSchema),
  parent: Schema.optionalKey(Schema.String),
})

export type DirectoryListingDto = Schema.Schema.Type<typeof DirectoryListingDtoSchema>

export const DirectoryRequestDtoSchema = Schema.Struct({
  path: Schema.String,
  showFiles: Schema.Boolean,
})

export type DirectoryRequestDto = Schema.Schema.Type<typeof DirectoryRequestDtoSchema>

export const GroupCountDtoSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt32()),
  group: Schema.String,
})

export type GroupCountDto = Schema.Schema.Type<typeof GroupCountDtoSchema>

export const HistoricalEventDtoSchema = Schema.Struct({
  bookId: Schema.optionalKey(Schema.String),
  id: Schema.String,
  properties: Schema.Record(Schema.String, Schema.String),
  seriesId: Schema.optionalKey(Schema.String),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  type: Schema.String,
})

export type HistoricalEventDto = Schema.Schema.Type<typeof HistoricalEventDtoSchema>

export const ItemAuthorDtoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Author's name", jsonSchemaExamples: ['gotson'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of a site owned by the author',
      jsonSchemaExamples: ['https://github.com/gotson'],
    }),
  ),
})

export type ItemAuthorDto = Schema.Schema.Type<typeof ItemAuthorDtoSchema>

export const KomgaExtensionDtoSchema = Schema.Struct({
  read: Schema.Boolean.annotate({
    description: 'Whether the current item has been marked read by the current user',
    jsonSchemaExamples: [false],
  }),
})

export type KomgaExtensionDto = Schema.Schema.Type<typeof KomgaExtensionDtoSchema>

export const ItemDtoSchema = Schema.Struct({
  _komga: Schema.optionalKey(
    KomgaExtensionDtoSchema.annotate({ description: 'Additional fields for the item' }),
  ),
  author: Schema.optionalKey(ItemAuthorDtoSchema.annotate({ description: 'Author of the item' })),
  content_html: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HTML of the item',
      jsonSchemaExamples: ['<p>A longer text…</p>'],
    }),
  ),
  date_modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Modification date in RFC 3339 format',
      jsonSchemaExamples: ['2023-12-15T00:00:00Z'],
    }),
  ),
  id: Schema.String.annotate({
    description: 'Unique for that item for that feed over time',
    jsonSchemaExamples: ['https://komga.org/blog/ebook-drop2'],
  }),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A plain text sentence or two describing the item',
      jsonSchemaExamples: ['Version 1.9.0 contains the second feature drop for Ebooks support.'],
    }),
  ),
  tags: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({
      description: 'Tags describing the item',
      jsonSchemaExamples: ['upgrade', 'komga'],
    }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Plain text title',
      jsonSchemaExamples: ['eBook drop 2'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the resource described by the item',
      jsonSchemaExamples: ['https://komga.org/blog/ebook-drop2'],
    }),
  ),
})

export type ItemDto = Schema.Schema.Type<typeof ItemDtoSchema>

export const JsonFeedDtoSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Provides more detail on what the feed is about',
      jsonSchemaExamples: ['Latest Komga announcements'],
    }),
  ),
  home_page_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the resource that the feed describes',
      jsonSchemaExamples: ['https://komga.org/blog'],
    }),
  ),
  items: Schema.Array(ItemDtoSchema),
  title: Schema.String.annotate({
    description: 'Name of the feed',
    jsonSchemaExamples: ['Announcements'],
  }),
  version: Schema.String.annotate({
    description: 'URL of the version of the format the feed uses',
    jsonSchemaExamples: ['https://jsonfeed.org/version/1'],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      version: 'https://jsonfeed.org/version/1',
      title: 'Announcements',
      home_page_url: 'https://komga.org/blog',
      description: 'Latest Komga announcements',
      items: [
        {
          id: 'https://komga.org/blog/ebook-drop2',
          url: 'https://komga.org/blog/ebook-drop2',
          title: 'eBook drop 2',
          summary: 'Version 1.9.0 contains the second feature drop for Ebooks support.',
          content_html: '<p>A longer text…</p>',
          date_modified: '2023-12-15T00:00:00Z',
          author: { name: 'gotson', url: 'https://github.com/gotson' },
          tags: ['upgrade', 'komga'],
          _komga: { read: false },
        },
        {
          id: 'https://komga.org/blog/ebook-support',
          url: 'https://komga.org/blog/ebook-support',
          title: 'eBook support',
          summary: 'Version 1.8.0 is bringing a long awaited feature: proper eBook support!',
          content_html: '<p>A longer text…</p>',
          date_modified: '2023-11-29T00:00:00Z',
          author: { name: 'gotson', url: 'https://github.com/gotson' },
          tags: ['upgrade', 'komga'],
          _komga: { read: true },
        },
      ],
    },
  ],
})

export type JsonFeedDto = Schema.Schema.Type<typeof JsonFeedDtoSchema>

export const LibraryCreationDtoSchema = Schema.Struct({
  analyzeDimensions: Schema.Boolean,
  convertToCbz: Schema.Boolean,
  emptyTrashAfterScan: Schema.Boolean,
  hashFiles: Schema.Boolean,
  hashKoreader: Schema.Boolean,
  hashPages: Schema.Boolean,
  importBarcodeIsbn: Schema.Boolean,
  importComicInfoBook: Schema.Boolean,
  importComicInfoCollection: Schema.Boolean,
  importComicInfoReadList: Schema.Boolean,
  importComicInfoSeries: Schema.Boolean,
  importComicInfoSeriesAppendVolume: Schema.Boolean,
  importEpubBook: Schema.Boolean,
  importEpubSeries: Schema.Boolean,
  importLocalArtwork: Schema.Boolean,
  importMylarSeries: Schema.Boolean,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  oneshotsDirectory: Schema.optionalKey(Schema.String),
  repairExtensions: Schema.Boolean,
  root: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  scanCbx: Schema.Boolean,
  scanDirectoryExclusions: Schema.Array(Schema.String).check(Schema.isUnique()),
  scanEpub: Schema.Boolean,
  scanForceModifiedTime: Schema.Boolean,
  scanInterval: Schema.Literals(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
  scanOnStartup: Schema.Boolean,
  scanPdf: Schema.Boolean,
  seriesCover: Schema.Literals(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
})

export type LibraryCreationDto = Schema.Schema.Type<typeof LibraryCreationDtoSchema>

export const LibraryDtoSchema = Schema.Struct({
  analyzeDimensions: Schema.Boolean,
  convertToCbz: Schema.Boolean,
  emptyTrashAfterScan: Schema.Boolean,
  hashFiles: Schema.Boolean,
  hashKoreader: Schema.Boolean,
  hashPages: Schema.Boolean,
  id: Schema.String,
  importBarcodeIsbn: Schema.Boolean,
  importComicInfoBook: Schema.Boolean,
  importComicInfoCollection: Schema.Boolean,
  importComicInfoReadList: Schema.Boolean,
  importComicInfoSeries: Schema.Boolean,
  importComicInfoSeriesAppendVolume: Schema.Boolean,
  importEpubBook: Schema.Boolean,
  importEpubSeries: Schema.Boolean,
  importLocalArtwork: Schema.Boolean,
  importMylarSeries: Schema.Boolean,
  name: Schema.String,
  oneshotsDirectory: Schema.optionalKey(Schema.String),
  repairExtensions: Schema.Boolean,
  root: Schema.String,
  scanCbx: Schema.Boolean,
  scanDirectoryExclusions: Schema.Array(Schema.String).check(Schema.isUnique()),
  scanEpub: Schema.Boolean,
  scanForceModifiedTime: Schema.Boolean,
  scanInterval: Schema.Literals(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
  scanOnStartup: Schema.Boolean,
  scanPdf: Schema.Boolean,
  seriesCover: Schema.Literals(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
  unavailable: Schema.Boolean,
})

export type LibraryDto = Schema.Schema.Type<typeof LibraryDtoSchema>

export const LibraryUpdateDtoSchema = Schema.Struct({
  analyzeDimensions: Schema.optionalKey(Schema.Boolean),
  convertToCbz: Schema.optionalKey(Schema.Boolean),
  emptyTrashAfterScan: Schema.optionalKey(Schema.Boolean),
  hashFiles: Schema.optionalKey(Schema.Boolean),
  hashKoreader: Schema.optionalKey(Schema.Boolean),
  hashPages: Schema.optionalKey(Schema.Boolean),
  importBarcodeIsbn: Schema.optionalKey(Schema.Boolean),
  importComicInfoBook: Schema.optionalKey(Schema.Boolean),
  importComicInfoCollection: Schema.optionalKey(Schema.Boolean),
  importComicInfoReadList: Schema.optionalKey(Schema.Boolean),
  importComicInfoSeries: Schema.optionalKey(Schema.Boolean),
  importComicInfoSeriesAppendVolume: Schema.optionalKey(Schema.Boolean),
  importEpubBook: Schema.optionalKey(Schema.Boolean),
  importEpubSeries: Schema.optionalKey(Schema.Boolean),
  importLocalArtwork: Schema.optionalKey(Schema.Boolean),
  importMylarSeries: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  oneshotsDirectory: Schema.optionalKey(Schema.String),
  repairExtensions: Schema.optionalKey(Schema.Boolean),
  root: Schema.optionalKey(Schema.String),
  scanCbx: Schema.optionalKey(Schema.Boolean),
  scanDirectoryExclusions: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  scanEpub: Schema.optionalKey(Schema.Boolean),
  scanForceModifiedTime: Schema.optionalKey(Schema.Boolean),
  scanInterval: Schema.optionalKey(
    Schema.Literals(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
  ),
  scanOnStartup: Schema.optionalKey(Schema.Boolean),
  scanPdf: Schema.optionalKey(Schema.Boolean),
  seriesCover: Schema.optionalKey(
    Schema.Literals(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
  ),
}).annotate({ description: "Fields to update. You can omit fields you don't want to update." })

export type LibraryUpdateDto = Schema.Schema.Type<typeof LibraryUpdateDtoSchema>

export const LocationSchema = Schema.Struct({
  fragments: Schema.Array(Schema.String),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  progression: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  totalProgression: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const MediaTypeSchema = Schema.Struct({
  charset: Schema.optionalKey(Schema.String),
  concrete: Schema.optionalKey(Schema.Boolean),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  qualityValue: Schema.optionalKey(Schema.Number),
  subtype: Schema.optionalKey(Schema.String),
  subtypeSuffix: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  wildcardSubtype: Schema.optionalKey(Schema.Boolean),
  wildcardType: Schema.optionalKey(Schema.Boolean),
})

export type MediaType = Schema.Schema.Type<typeof MediaTypeSchema>

export const OAuth2ClientDtoSchema = Schema.Struct({
  name: Schema.String,
  registrationId: Schema.String,
})

export type OAuth2ClientDto = Schema.Schema.Type<typeof OAuth2ClientDtoSchema>

export const SortObjectSchema = Schema.Struct({
  empty: Schema.optionalKey(Schema.Boolean),
  sorted: Schema.optionalKey(Schema.Boolean),
  unsorted: Schema.optionalKey(Schema.Boolean),
})

export type SortObject = Schema.Schema.Type<typeof SortObjectSchema>

export const PageableObjectSchema = Schema.Struct({
  offset: Schema.optionalKey(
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
  pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  paged: Schema.optionalKey(Schema.Boolean),
  sort: Schema.optionalKey(SortObjectSchema),
  unpaged: Schema.optionalKey(Schema.Boolean),
})

export type PageableObject = Schema.Schema.Type<typeof PageableObjectSchema>

export const PageAuthenticationActivityDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(AuthenticationActivityDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageAuthenticationActivityDto = Schema.Schema.Type<
  typeof PageAuthenticationActivityDtoSchema
>

export const PageAuthorDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(AuthorDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageAuthorDto = Schema.Schema.Type<typeof PageAuthorDtoSchema>

export const PageBookDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(BookDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageBookDto = Schema.Schema.Type<typeof PageBookDtoSchema>

export const PageCollectionDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(CollectionDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageCollectionDto = Schema.Schema.Type<typeof PageCollectionDtoSchema>

export const PageDtoSchema = Schema.Struct({
  fileName: Schema.String,
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  mediaType: Schema.String,
  number: Schema.Number.check(Schema.isInt32()),
  size: Schema.String,
  sizeBytes: Schema.optionalKey(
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
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageDto = Schema.Schema.Type<typeof PageDtoSchema>

export const PageHashCreationDtoSchema = Schema.Struct({
  action: Schema.Literals(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE']),
  hash: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  size: Schema.optionalKey(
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
})

export type PageHashCreationDto = Schema.Schema.Type<typeof PageHashCreationDtoSchema>

export const PageHashKnownDtoSchema = Schema.Struct({
  action: Schema.Literals(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE']),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleteCount: Schema.Number.check(Schema.isInt32()),
  hash: Schema.String,
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  matchCount: Schema.Number.check(Schema.isInt32()),
  size: Schema.optionalKey(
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
})

export type PageHashKnownDto = Schema.Schema.Type<typeof PageHashKnownDtoSchema>

export const PageHashMatchDtoSchema = Schema.Struct({
  bookId: Schema.String,
  fileName: Schema.String,
  fileSize: Schema.Union([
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
  mediaType: Schema.String,
  pageNumber: Schema.Number.check(Schema.isInt32()),
  url: Schema.String,
})

export type PageHashMatchDto = Schema.Schema.Type<typeof PageHashMatchDtoSchema>

export const PageHashUnknownDtoSchema = Schema.Struct({
  hash: Schema.String,
  matchCount: Schema.Number.check(Schema.isInt32()),
  size: Schema.optionalKey(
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
})

export type PageHashUnknownDto = Schema.Schema.Type<typeof PageHashUnknownDtoSchema>

export const PageHistoricalEventDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(HistoricalEventDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageHistoricalEventDto = Schema.Schema.Type<typeof PageHistoricalEventDtoSchema>

export const PageIntegerSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageInteger = Schema.Schema.Type<typeof PageIntegerSchema>

export const PagePageHashKnownDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PageHashKnownDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PagePageHashKnownDto = Schema.Schema.Type<typeof PagePageHashKnownDtoSchema>

export const PagePageHashMatchDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PageHashMatchDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PagePageHashMatchDto = Schema.Schema.Type<typeof PagePageHashMatchDtoSchema>

export const PagePageHashUnknownDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PageHashUnknownDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PagePageHashUnknownDto = Schema.Schema.Type<typeof PagePageHashUnknownDtoSchema>

export const ReadListDtoSchema = Schema.Struct({
  bookIds: Schema.Array(Schema.String),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  filtered: Schema.Boolean,
  id: Schema.String,
  lastModifiedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: Schema.String,
  ordered: Schema.Boolean,
  summary: Schema.String,
})

export type ReadListDto = Schema.Schema.Type<typeof ReadListDtoSchema>

export const PageReadListDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(ReadListDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageReadListDto = Schema.Schema.Type<typeof PageReadListDtoSchema>

export const PageResponseNotableEntityDtoSchema = Schema.Struct({
  content: Schema.Array(NotableEntityDtoSchema).annotate({
    description: 'List of items contained in the current page',
  }),
  first: Schema.Boolean.annotate({
    description: 'Indicates if the current page is the first page',
    jsonSchemaExamples: [true],
  }),
  last: Schema.Boolean.annotate({
    description: 'Indicates if the current page is the last page',
    jsonSchemaExamples: [false],
  }),
  page: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Zero-based page index (0..N)',
    jsonSchemaExamples: [0],
  }),
  size: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of items requested per page',
    jsonSchemaExamples: [20],
  }),
  totalElements: Schema.Union([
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
    )
    .annotate({
      description: 'Total number of elements across all pages',
      jsonSchemaExamples: [105],
    }),
  totalPages: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of calculated pages',
    jsonSchemaExamples: [6],
  }),
}).annotate({ description: 'Paginated API response container' })

export type PageResponseNotableEntityDto = Schema.Schema.Type<
  typeof PageResponseNotableEntityDtoSchema
>

export const PageResponseStringSchema = Schema.Struct({
  content: Schema.Array(Schema.String).annotate({
    description: 'List of items contained in the current page',
  }),
  first: Schema.Boolean.annotate({
    description: 'Indicates if the current page is the first page',
    jsonSchemaExamples: [true],
  }),
  last: Schema.Boolean.annotate({
    description: 'Indicates if the current page is the last page',
    jsonSchemaExamples: [false],
  }),
  page: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Zero-based page index (0..N)',
    jsonSchemaExamples: [0],
  }),
  size: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of items requested per page',
    jsonSchemaExamples: [20],
  }),
  totalElements: Schema.Union([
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
    )
    .annotate({
      description: 'Total number of elements across all pages',
      jsonSchemaExamples: [105],
    }),
  totalPages: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of calculated pages',
    jsonSchemaExamples: [6],
  }),
}).annotate({ description: 'Paginated API response container' })

export type PageResponseString = Schema.Schema.Type<typeof PageResponseStringSchema>

export const SeriesMetadataDtoSchema = Schema.Struct({
  ageRating: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ageRatingLock: Schema.Boolean,
  alternateTitles: Schema.Array(AlternateTitleDtoSchema),
  alternateTitlesLock: Schema.Boolean,
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  genres: Schema.Array(Schema.String).check(Schema.isUnique()),
  genresLock: Schema.Boolean,
  language: Schema.String,
  languageLock: Schema.Boolean,
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  links: Schema.Array(WebLinkDtoSchema),
  linksLock: Schema.Boolean,
  publisher: Schema.String,
  publisherLock: Schema.Boolean,
  readingDirection: Schema.String,
  readingDirectionLock: Schema.Boolean,
  sharingLabels: Schema.Array(Schema.String).check(Schema.isUnique()),
  sharingLabelsLock: Schema.Boolean,
  status: Schema.String,
  statusLock: Schema.Boolean,
  summary: Schema.String,
  summaryLock: Schema.Boolean,
  tags: Schema.Array(Schema.String).check(Schema.isUnique()),
  tagsLock: Schema.Boolean,
  title: Schema.String,
  titleLock: Schema.Boolean,
  titleSort: Schema.String,
  titleSortLock: Schema.Boolean,
  totalBookCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalBookCountLock: Schema.Boolean,
})

export type SeriesMetadataDto = Schema.Schema.Type<typeof SeriesMetadataDtoSchema>

export const SeriesDtoSchema = Schema.Struct({
  booksCount: Schema.Number.check(Schema.isInt32()),
  booksInProgressCount: Schema.Number.check(Schema.isInt32()),
  booksMetadata: BookMetadataAggregationDtoSchema,
  booksReadCount: Schema.Number.check(Schema.isInt32()),
  booksUnreadCount: Schema.Number.check(Schema.isInt32()),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted: Schema.Boolean,
  fileLastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String,
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  libraryId: Schema.String,
  metadata: SeriesMetadataDtoSchema,
  name: Schema.String,
  oneshot: Schema.Boolean,
  url: Schema.String,
})

export type SeriesDto = Schema.Schema.Type<typeof SeriesDtoSchema>

export const PageSeriesDtoSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(SeriesDtoSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageSeriesDto = Schema.Schema.Type<typeof PageSeriesDtoSchema>

export const PageStringSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(Schema.String)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableObjectSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortObjectSchema),
  totalElements: Schema.optionalKey(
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
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageString = Schema.Schema.Type<typeof PageStringSchema>

export const PasswordUpdateDtoSchema = Schema.Struct({
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type PasswordUpdateDto = Schema.Schema.Type<typeof PasswordUpdateDtoSchema>

export const R2DeviceSchema = Schema.Struct({ id: Schema.String, name: Schema.String })

export type R2Device = Schema.Schema.Type<typeof R2DeviceSchema>

export const TextSchema = Schema.Struct({
  after: Schema.optionalKey(Schema.String),
  before: Schema.optionalKey(Schema.String),
  highlight: Schema.optionalKey(Schema.String),
})

export type Text = Schema.Schema.Type<typeof TextSchema>

export const R2LocatorSchema = Schema.Struct({
  href: Schema.String,
  koboSpan: Schema.optionalKey(Schema.String),
  locations: Schema.optionalKey(LocationSchema),
  text: Schema.optionalKey(TextSchema),
  title: Schema.optionalKey(Schema.String),
  type: Schema.String,
})

export type R2Locator = Schema.Schema.Type<typeof R2LocatorSchema>

export const R2PositionsSchema = Schema.Struct({
  positions: Schema.Array(R2LocatorSchema),
  total: Schema.Number.check(Schema.isInt32()),
})

export type R2Positions = Schema.Schema.Type<typeof R2PositionsSchema>

export const R2ProgressionSchema = Schema.Struct({
  device: R2DeviceSchema,
  locator: R2LocatorSchema,
  modified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type R2Progression = Schema.Schema.Type<typeof R2ProgressionSchema>

export const ReadListCreationDtoSchema = Schema.Struct({
  bookIds: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  ordered: Schema.Boolean,
  summary: Schema.String,
})

export type ReadListCreationDto = Schema.Schema.Type<typeof ReadListCreationDtoSchema>

export const ReadListMatchDtoSchema = Schema.Struct({
  errorCode: Schema.String,
  name: Schema.String,
})

export type ReadListMatchDto = Schema.Schema.Type<typeof ReadListMatchDtoSchema>

export const ReadListRequestBookDtoSchema = Schema.Struct({
  number: Schema.String,
  series: Schema.Array(Schema.String).check(Schema.isUnique()),
})

export type ReadListRequestBookDto = Schema.Schema.Type<typeof ReadListRequestBookDtoSchema>

export const ReadListRequestBookMatchBookDtoSchema = Schema.Struct({
  bookId: Schema.String,
  number: Schema.String,
  title: Schema.String,
})

export type ReadListRequestBookMatchBookDto = Schema.Schema.Type<
  typeof ReadListRequestBookMatchBookDtoSchema
>

export const ReadListRequestBookMatchSeriesDtoSchema = Schema.Struct({
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  seriesId: Schema.String,
  title: Schema.String,
})

export type ReadListRequestBookMatchSeriesDto = Schema.Schema.Type<
  typeof ReadListRequestBookMatchSeriesDtoSchema
>

export const ReadListRequestBookMatchDtoSchema = Schema.Struct({
  books: Schema.Array(ReadListRequestBookMatchBookDtoSchema),
  series: ReadListRequestBookMatchSeriesDtoSchema,
})

export type ReadListRequestBookMatchDto = Schema.Schema.Type<
  typeof ReadListRequestBookMatchDtoSchema
>

export const ReadListRequestBookMatchesDtoSchema = Schema.Struct({
  matches: Schema.Array(ReadListRequestBookMatchDtoSchema),
  request: ReadListRequestBookDtoSchema,
})

export type ReadListRequestBookMatchesDto = Schema.Schema.Type<
  typeof ReadListRequestBookMatchesDtoSchema
>

export const ReadListRequestMatchDtoSchema = Schema.Struct({
  errorCode: Schema.String,
  readListMatch: ReadListMatchDtoSchema,
  requests: Schema.Array(ReadListRequestBookMatchesDtoSchema),
})

export type ReadListRequestMatchDto = Schema.Schema.Type<typeof ReadListRequestMatchDtoSchema>

export const ReadListUpdateDtoSchema = Schema.Struct({
  bookIds: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  ordered: Schema.optionalKey(Schema.Boolean),
  summary: Schema.optionalKey(Schema.String),
})

export type ReadListUpdateDto = Schema.Schema.Type<typeof ReadListUpdateDtoSchema>

export const ReadProgressUpdateDtoSchema = Schema.Struct({
  completed: Schema.optionalKey(Schema.Boolean),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({
  description:
    'page can be omitted if completed is set to true. completed can be omitted, and will be set accordingly depending on the page passed and the total number of pages in the book.',
})

export type ReadProgressUpdateDto = Schema.Schema.Type<typeof ReadProgressUpdateDtoSchema>

export const ReleaseDtoSchema = Schema.Struct({
  description: Schema.String,
  latest: Schema.Boolean,
  preRelease: Schema.Boolean,
  releaseDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  url: Schema.String,
  version: Schema.String,
})

export type ReleaseDto = Schema.Schema.Type<typeof ReleaseDtoSchema>

export const ScanRequestDtoSchema = Schema.Struct({ path: Schema.String })

export type ScanRequestDto = Schema.Schema.Type<typeof ScanRequestDtoSchema>

export const SearchConditionAgeRatingSchema = Schema.Struct({
  ageRating: SearchOperatorNumericNullableIntegerSchema,
})

export type SearchConditionAgeRating = Schema.Schema.Type<typeof SearchConditionAgeRatingSchema>

export const SearchConditionCollectionIdSchema = Schema.Struct({
  collectionId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionCollectionId = Schema.Schema.Type<
  typeof SearchConditionCollectionIdSchema
>

export const SearchConditionCompleteSchema = Schema.Struct({
  complete: SearchOperatorBooleanSchema,
})

export type SearchConditionComplete = Schema.Schema.Type<typeof SearchConditionCompleteSchema>

export const SearchConditionTitleSortSchema = Schema.Struct({
  titleSort: SearchOperatorStringSchema,
})

export type SearchConditionTitleSort = Schema.Schema.Type<typeof SearchConditionTitleSortSchema>

export const SearchConditionSharingLabelSchema = Schema.Struct({
  sharingLabel: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionSharingLabel = Schema.Schema.Type<
  typeof SearchConditionSharingLabelSchema
>

export const SearchConditionPublisherSchema = Schema.Struct({
  publisher: SearchOperatorEqualityStringSchema,
})

export type SearchConditionPublisher = Schema.Schema.Type<typeof SearchConditionPublisherSchema>

export const SearchConditionLanguageSchema = Schema.Struct({
  language: SearchOperatorEqualityStringSchema,
})

export type SearchConditionLanguage = Schema.Schema.Type<typeof SearchConditionLanguageSchema>

export const SearchConditionGenreSchema = Schema.Struct({
  genre: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionGenre = Schema.Schema.Type<typeof SearchConditionGenreSchema>

export const SearchConditionSeriesStatusSchema = Schema.Struct({
  seriesStatus: SearchOperatorEqualityStatusSchema,
})

export type SearchConditionSeriesStatus = Schema.Schema.Type<
  typeof SearchConditionSeriesStatusSchema
>

type SearchConditionAllOfSeriesType = {
  allOf: readonly Schema.Schema.Type<typeof SearchConditionSeriesSchema>[]
}

export const SearchConditionAllOfSeriesSchema: Schema.Codec<
  SearchConditionAllOfSeriesType,
  unknown
> = Schema.Struct({ allOf: Schema.Array(Schema.suspend(() => SearchConditionSeriesSchema)) })

export type SearchConditionAllOfSeries = Schema.Schema.Type<typeof SearchConditionAllOfSeriesSchema>

type SearchConditionSeriesType =
  | Schema.Schema.Type<typeof SearchConditionAnyOfSeriesSchema>
  | Schema.Schema.Type<typeof SearchConditionAllOfSeriesSchema>
  | Schema.Schema.Type<typeof SearchConditionLibraryIdSchema>
  | Schema.Schema.Type<typeof SearchConditionCollectionIdSchema>
  | Schema.Schema.Type<typeof SearchConditionDeletedSchema>
  | Schema.Schema.Type<typeof SearchConditionCompleteSchema>
  | Schema.Schema.Type<typeof SearchConditionOneShotSchema>
  | Schema.Schema.Type<typeof SearchConditionTitleSchema>
  | Schema.Schema.Type<typeof SearchConditionTitleSortSchema>
  | Schema.Schema.Type<typeof SearchConditionReleaseDateSchema>
  | Schema.Schema.Type<typeof SearchConditionTagSchema>
  | Schema.Schema.Type<typeof SearchConditionSharingLabelSchema>
  | Schema.Schema.Type<typeof SearchConditionPublisherSchema>
  | Schema.Schema.Type<typeof SearchConditionLanguageSchema>
  | Schema.Schema.Type<typeof SearchConditionGenreSchema>
  | Schema.Schema.Type<typeof SearchConditionAgeRatingSchema>
  | Schema.Schema.Type<typeof SearchConditionReadStatusSchema>
  | Schema.Schema.Type<typeof SearchConditionSeriesStatusSchema>
  | Schema.Schema.Type<typeof SearchConditionAuthorSchema>
  | Schema.Schema.Type<typeof SearchConditionNotableEntitySchema>

export const SearchConditionSeriesSchema: Schema.Codec<SearchConditionSeriesType, unknown> =
  Schema.Union([
    Schema.suspend(() => SearchConditionAnyOfSeriesSchema),
    Schema.suspend(() => SearchConditionAllOfSeriesSchema),
    SearchConditionLibraryIdSchema,
    SearchConditionCollectionIdSchema,
    SearchConditionDeletedSchema,
    SearchConditionCompleteSchema,
    SearchConditionOneShotSchema,
    SearchConditionTitleSchema,
    SearchConditionTitleSortSchema,
    SearchConditionReleaseDateSchema,
    SearchConditionTagSchema,
    SearchConditionSharingLabelSchema,
    SearchConditionPublisherSchema,
    SearchConditionLanguageSchema,
    SearchConditionGenreSchema,
    SearchConditionAgeRatingSchema,
    SearchConditionReadStatusSchema,
    SearchConditionSeriesStatusSchema,
    SearchConditionAuthorSchema,
    SearchConditionNotableEntitySchema,
  ])

export type SearchConditionSeries = Schema.Schema.Type<typeof SearchConditionSeriesSchema>

type SearchConditionAnyOfSeriesType = {
  anyOf: readonly Schema.Schema.Type<typeof SearchConditionSeriesSchema>[]
}

export const SearchConditionAnyOfSeriesSchema: Schema.Codec<
  SearchConditionAnyOfSeriesType,
  unknown
> = Schema.Struct({ anyOf: Schema.Array(Schema.suspend(() => SearchConditionSeriesSchema)) })

export type SearchConditionAnyOfSeries = Schema.Schema.Type<typeof SearchConditionAnyOfSeriesSchema>

export const SeriesMetadataUpdateDtoSchema = Schema.Struct({
  ageRating: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ageRatingLock: Schema.optionalKey(Schema.Boolean),
  alternateTitles: Schema.optionalKey(Schema.Array(AlternateTitleUpdateDtoSchema)),
  alternateTitlesLock: Schema.optionalKey(Schema.Boolean),
  genres: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  genresLock: Schema.optionalKey(Schema.Boolean),
  language: Schema.optionalKey(Schema.String),
  languageLock: Schema.optionalKey(Schema.Boolean),
  links: Schema.optionalKey(Schema.Array(WebLinkUpdateDtoSchema)),
  linksLock: Schema.optionalKey(Schema.Boolean),
  publisher: Schema.optionalKey(Schema.String),
  publisherLock: Schema.optionalKey(Schema.Boolean),
  readingDirection: Schema.optionalKey(
    Schema.Literals(['LEFT_TO_RIGHT', 'RIGHT_TO_LEFT', 'VERTICAL', 'WEBTOON']),
  ),
  readingDirectionLock: Schema.optionalKey(Schema.Boolean),
  sharingLabels: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  sharingLabelsLock: Schema.optionalKey(Schema.Boolean),
  status: Schema.optionalKey(Schema.Literals(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
  statusLock: Schema.optionalKey(Schema.Boolean),
  summary: Schema.optionalKey(Schema.String),
  summaryLock: Schema.optionalKey(Schema.Boolean),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  tagsLock: Schema.optionalKey(Schema.Boolean),
  title: Schema.optionalKey(Schema.String),
  titleLock: Schema.optionalKey(Schema.Boolean),
  titleSort: Schema.optionalKey(Schema.String),
  titleSortLock: Schema.optionalKey(Schema.Boolean),
  totalBookCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalBookCountLock: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
})

export type SeriesMetadataUpdateDto = Schema.Schema.Type<typeof SeriesMetadataUpdateDtoSchema>

export const SeriesSearchSchema = Schema.Struct({
  condition: Schema.optionalKey(SearchConditionSeriesSchema),
  fullTextSearch: Schema.optionalKey(Schema.String),
})

export type SeriesSearch = Schema.Schema.Type<typeof SeriesSearchSchema>

export const SettingMultiSourceIntegerSchema = Schema.Struct({
  configurationSource: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  databaseSource: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  effectiveValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SettingMultiSourceInteger = Schema.Schema.Type<typeof SettingMultiSourceIntegerSchema>

export const SettingMultiSourceStringSchema = Schema.Struct({
  configurationSource: Schema.optionalKey(Schema.String),
  databaseSource: Schema.optionalKey(Schema.String),
  effectiveValue: Schema.optionalKey(Schema.String),
})

export type SettingMultiSourceString = Schema.Schema.Type<typeof SettingMultiSourceStringSchema>

export const SettingsDtoSchema = Schema.Struct({
  deleteEmptyCollections: Schema.optionalKey(Schema.Boolean),
  deleteEmptyReadLists: Schema.optionalKey(Schema.Boolean),
  kepubifyPath: Schema.optionalKey(SettingMultiSourceStringSchema),
  koboPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  koboProxy: Schema.optionalKey(Schema.Boolean),
  maxUploadFileSizeBytes: Schema.optionalKey(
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
  nextUiAsDefault: Schema.optionalKey(Schema.Boolean),
  rememberMeDurationDays: Schema.optionalKey(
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
  serverContextPath: Schema.optionalKey(SettingMultiSourceStringSchema),
  serverPort: Schema.optionalKey(SettingMultiSourceIntegerSchema),
  taskPoolSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  thumbnailSize: Schema.optionalKey(Schema.Literals(['DEFAULT', 'MEDIUM', 'LARGE', 'XLARGE'])),
})

export type SettingsDto = Schema.Schema.Type<typeof SettingsDtoSchema>

export const SettingsUpdateDtoSchema = Schema.Struct({
  deleteEmptyCollections: Schema.optionalKey(Schema.Boolean),
  deleteEmptyReadLists: Schema.optionalKey(Schema.Boolean),
  kepubifyPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Will be removed in a future version',
      jsonSchemaDeprecated: true,
    }),
  ),
  koboPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(65535)),
  ),
  koboProxy: Schema.optionalKey(Schema.Boolean),
  nextUiAsDefault: Schema.optionalKey(Schema.Boolean),
  rememberMeDurationDays: Schema.optionalKey(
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
  renewRememberMeKey: Schema.optionalKey(Schema.Boolean),
  serverContextPath: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\/[\w-\/]*[a-zA-Z0-9]$/)),
  ),
  serverPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(65535)),
  ),
  taskPoolSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  thumbnailSize: Schema.optionalKey(Schema.Literals(['DEFAULT', 'MEDIUM', 'LARGE', 'XLARGE'])),
}).annotate({ description: "Fields to update. You can omit fields you don't want to update." })

export type SettingsUpdateDto = Schema.Schema.Type<typeof SettingsUpdateDtoSchema>

export const SharedLibrariesUpdateDtoSchema = Schema.Struct({
  all: Schema.Boolean,
  libraryIds: Schema.Array(Schema.String).check(Schema.isUnique()),
})

export type SharedLibrariesUpdateDto = Schema.Schema.Type<typeof SharedLibrariesUpdateDtoSchema>

export const StreamingResponseBodySchema = Schema.Unknown

export type StreamingResponseBody = Schema.Schema.Type<typeof StreamingResponseBodySchema>

export const TachiyomiReadProgressDtoSchema = Schema.Struct({
  booksCount: Schema.Number.check(Schema.isInt32()),
  booksInProgressCount: Schema.Number.check(Schema.isInt32()),
  booksReadCount: Schema.Number.check(Schema.isInt32()),
  booksUnreadCount: Schema.Number.check(Schema.isInt32()),
  lastReadContinuousIndex: Schema.Number.check(Schema.isInt32()),
})

export type TachiyomiReadProgressDto = Schema.Schema.Type<typeof TachiyomiReadProgressDtoSchema>

export const TachiyomiReadProgressUpdateDtoSchema = Schema.Struct({
  lastBookRead: Schema.Number.check(Schema.isInt32()),
})

export type TachiyomiReadProgressUpdateDto = Schema.Schema.Type<
  typeof TachiyomiReadProgressUpdateDtoSchema
>

export const TachiyomiReadProgressUpdateV2DtoSchema = Schema.Struct({
  lastBookNumberSortRead: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})

export type TachiyomiReadProgressUpdateV2Dto = Schema.Schema.Type<
  typeof TachiyomiReadProgressUpdateV2DtoSchema
>

export const TachiyomiReadProgressV2DtoSchema = Schema.Struct({
  booksCount: Schema.Number.check(Schema.isInt32()),
  booksInProgressCount: Schema.Number.check(Schema.isInt32()),
  booksReadCount: Schema.Number.check(Schema.isInt32()),
  booksUnreadCount: Schema.Number.check(Schema.isInt32()),
  lastReadContinuousNumberSort: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  maxNumberSort: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})

export type TachiyomiReadProgressV2Dto = Schema.Schema.Type<typeof TachiyomiReadProgressV2DtoSchema>

export const ThumbnailBookDtoSchema = Schema.Struct({
  bookId: Schema.String,
  fileSize: Schema.Union([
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
  height: Schema.Number.check(Schema.isInt32()),
  id: Schema.String,
  mediaType: Schema.String,
  selected: Schema.Boolean,
  type: Schema.String,
  width: Schema.Number.check(Schema.isInt32()),
})

export type ThumbnailBookDto = Schema.Schema.Type<typeof ThumbnailBookDtoSchema>

export const ThumbnailReadListDtoSchema = Schema.Struct({
  fileSize: Schema.Union([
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
  height: Schema.Number.check(Schema.isInt32()),
  id: Schema.String,
  mediaType: Schema.String,
  readListId: Schema.String,
  selected: Schema.Boolean,
  type: Schema.String,
  width: Schema.Number.check(Schema.isInt32()),
})

export type ThumbnailReadListDto = Schema.Schema.Type<typeof ThumbnailReadListDtoSchema>

export const ThumbnailSeriesCollectionDtoSchema = Schema.Struct({
  collectionId: Schema.String,
  fileSize: Schema.Union([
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
  height: Schema.Number.check(Schema.isInt32()),
  id: Schema.String,
  mediaType: Schema.String,
  selected: Schema.Boolean,
  type: Schema.String,
  width: Schema.Number.check(Schema.isInt32()),
})

export type ThumbnailSeriesCollectionDto = Schema.Schema.Type<
  typeof ThumbnailSeriesCollectionDtoSchema
>

export const ThumbnailSeriesDtoSchema = Schema.Struct({
  fileSize: Schema.Union([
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
  height: Schema.Number.check(Schema.isInt32()),
  id: Schema.String,
  mediaType: Schema.String,
  selected: Schema.Boolean,
  seriesId: Schema.String,
  type: Schema.String,
  width: Schema.Number.check(Schema.isInt32()),
})

export type ThumbnailSeriesDto = Schema.Schema.Type<typeof ThumbnailSeriesDtoSchema>

export const TransientBookDtoSchema = Schema.Struct({
  comment: Schema.String,
  fileLastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  files: Schema.Array(Schema.String),
  id: Schema.String,
  mediaType: Schema.String,
  name: Schema.String,
  number: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  pages: Schema.Array(PageDtoSchema),
  seriesId: Schema.optionalKey(Schema.String),
  size: Schema.String,
  sizeBytes: Schema.Union([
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
  status: Schema.String,
  url: Schema.String,
})

export type TransientBookDto = Schema.Schema.Type<typeof TransientBookDtoSchema>

export const UserCreationDtoSchema = Schema.Struct({
  ageRestriction: Schema.optionalKey(AgeRestrictionUpdateDtoSchema),
  email: Schema.String,
  labelsAllow: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  labelsExclude: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  roles: Schema.Array(Schema.String),
  sharedLibraries: Schema.optionalKey(SharedLibrariesUpdateDtoSchema),
})

export type UserCreationDto = Schema.Schema.Type<typeof UserCreationDtoSchema>

export const UserDtoSchema = Schema.Struct({
  ageRestriction: Schema.optionalKey(AgeRestrictionDtoSchema),
  email: Schema.String,
  id: Schema.String,
  labelsAllow: Schema.Array(Schema.String).check(Schema.isUnique()),
  labelsExclude: Schema.Array(Schema.String).check(Schema.isUnique()),
  roles: Schema.Array(Schema.String).check(Schema.isUnique()),
  sharedAllLibraries: Schema.Boolean,
  sharedLibrariesIds: Schema.Array(Schema.String).check(Schema.isUnique()),
})

export type UserDto = Schema.Schema.Type<typeof UserDtoSchema>

export const UserUpdateDtoSchema = Schema.Struct({
  ageRestriction: Schema.optionalKey(AgeRestrictionUpdateDtoSchema),
  labelsAllow: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  labelsExclude: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  roles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  sharedLibraries: Schema.optionalKey(SharedLibrariesUpdateDtoSchema),
})

export type UserUpdateDto = Schema.Schema.Type<typeof UserUpdateDtoSchema>

export const ViolationSchema = Schema.Struct({
  fieldName: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
})

export type Violation = Schema.Schema.Type<typeof ViolationSchema>

export const ValidationErrorResponseSchema = Schema.Struct({
  violations: Schema.Array(ViolationSchema),
})

export type ValidationErrorResponse = Schema.Schema.Type<typeof ValidationErrorResponseSchema>

export const WPLinkDtoSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  href: Schema.optionalKey(Schema.String),
  properties: Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)),
  rel: Schema.optionalKey(Schema.String),
  templated: Schema.optionalKey(Schema.Boolean),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type WPLinkDto = Schema.Schema.Type<typeof WPLinkDtoSchema>

export const WPContributorDtoSchema = Schema.Struct({
  links: Schema.Array(WPLinkDtoSchema),
  name: Schema.String,
  position: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type WPContributorDto = Schema.Schema.Type<typeof WPContributorDtoSchema>

export const WPBelongsToDtoSchema = Schema.Struct({
  collection: Schema.Array(WPContributorDtoSchema),
  series: Schema.Array(WPContributorDtoSchema),
})

export type WPBelongsToDto = Schema.Schema.Type<typeof WPBelongsToDtoSchema>

export const WPMetadataDtoSchema = Schema.Struct({
  artist: Schema.Array(Schema.String),
  author: Schema.Array(Schema.String),
  belongsTo: Schema.optionalKey(WPBelongsToDtoSchema),
  colorist: Schema.Array(Schema.String),
  conformsTo: Schema.optionalKey(Schema.String),
  contributor: Schema.Array(Schema.String),
  description: Schema.optionalKey(Schema.String),
  editor: Schema.Array(Schema.String),
  identifier: Schema.optionalKey(Schema.String),
  illustrator: Schema.Array(Schema.String),
  inker: Schema.Array(Schema.String),
  language: Schema.optionalKey(Schema.String),
  letterer: Schema.Array(Schema.String),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  numberOfPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  penciler: Schema.Array(Schema.String),
  published: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  publisher: Schema.Array(Schema.String),
  readingProgression: Schema.optionalKey(Schema.Literals(['rtl', 'ltr', 'ttb', 'btt', 'auto'])),
  rendition: Schema.Record(Schema.String, Schema.Unknown),
  sortAs: Schema.optionalKey(Schema.String),
  subject: Schema.Array(Schema.String),
  subtitle: Schema.optionalKey(Schema.String),
  title: Schema.String,
  translator: Schema.Array(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type WPMetadataDto = Schema.Schema.Type<typeof WPMetadataDtoSchema>

export const WPPublicationDtoSchema = Schema.Struct({
  context: Schema.optionalKey(Schema.String),
  images: Schema.Array(WPLinkDtoSchema),
  landmarks: Schema.Array(WPLinkDtoSchema),
  links: Schema.Array(WPLinkDtoSchema),
  metadata: WPMetadataDtoSchema,
  pageList: Schema.Array(WPLinkDtoSchema),
  readingOrder: Schema.Array(WPLinkDtoSchema),
  resources: Schema.Array(WPLinkDtoSchema),
  toc: Schema.Array(WPLinkDtoSchema),
})

export type WPPublicationDto = Schema.Schema.Type<typeof WPPublicationDtoSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getActuatorInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getApiLogoutHandler = defineHandler({})

export const postApiLogoutHandler = defineHandler({})

export const getApiV1AgeRatingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const getApiV1AnnouncementsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(JsonFeedDtoSchema),
})

export const putApiV1AnnouncementsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const getApiV1AuthorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      library_id: Schema.optionalKey(Schema.String),
      collection_id: Schema.optionalKey(Schema.String),
      series_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuthorDtoSchema)),
})

export const getApiV1AuthorsNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1AuthorsRolesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1BooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      media_status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          ),
        ),
      ),
      read_status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS']))),
        ),
      ),
      released_after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      tag: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageBookDtoSchema),
})

export const getApiV1BooksDuplicatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageBookDtoSchema),
})

export const postApiV1BooksImportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookImportBatchDtoSchema),
})

export const getApiV1BooksLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageBookDtoSchema),
})

export const postApiV1BooksListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BookSearchSchema),
  response: Schema.toStandardSchemaV1(PageBookDtoSchema),
})

export const patchApiV1BooksMetadataHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, BookMetadataUpdateDtoSchema).annotate({
      description:
        "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
    }),
  ),
})

export const getApiV1BooksOndeckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageBookDtoSchema),
})

export const putApiV1BooksThumbnailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      for_bigger_result_only: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getApiV1BooksBookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(BookDtoSchema),
})

export const postApiV1BooksBookIdAnalyzeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
})

export const getApiV1BooksBookIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(StreamingResponseBodySchema),
})

export const deleteApiV1BooksBookIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
})

export const getApiV1BooksBookIdFileHandler2 = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(StreamingResponseBodySchema),
})

export const getApiV1BooksBookIdManifestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(WPPublicationDtoSchema),
})

export const getApiV1BooksBookIdManifestDivinaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(WPPublicationDtoSchema),
})

export const getApiV1BooksBookIdManifestEpubHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(WPPublicationDtoSchema),
})

export const getApiV1BooksBookIdManifestPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(WPPublicationDtoSchema),
})

export const patchApiV1BooksBookIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  json: Schema.toStandardSchemaV1(BookMetadataUpdateDtoSchema),
})

export const postApiV1BooksBookIdMetadataRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
})

export const getApiV1BooksBookIdNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(BookDtoSchema),
})

export const getApiV1BooksBookIdPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(PageDtoSchema)),
})

export const getApiV1BooksBookIdPagesPageNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      bookId: Schema.String,
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      convert: Schema.optionalKey(Schema.Literals(['jpeg', 'png'])),
      zero_based: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      contentNegotiation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                charset: Schema.optionalKey(Schema.String),
                concrete: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
                parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                qualityValue: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
                subtype: Schema.optionalKey(Schema.String),
                subtypeSuffix: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                wildcardSubtype: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
                wildcardType: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const getApiV1BooksBookIdPagesPageNumberRawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      bookId: Schema.String,
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV1BooksBookIdPagesPageNumberThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      bookId: Schema.String,
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1BooksBookIdPositionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(R2PositionsSchema),
})

export const getApiV1BooksBookIdPreviousHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(BookDtoSchema),
})

export const getApiV1BooksBookIdProgressionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(R2ProgressionSchema),
})

export const putApiV1BooksBookIdProgressionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  json: Schema.toStandardSchemaV1(R2ProgressionSchema),
})

export const deleteApiV1BooksBookIdReadProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
})

export const patchApiV1BooksBookIdReadProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  json: Schema.toStandardSchemaV1(ReadProgressUpdateDtoSchema),
})

export const getApiV1BooksBookIdReadlistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ReadListDtoSchema)),
})

export const getApiV1BooksBookIdResourceResourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bookId: Schema.String, resource: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV1BooksBookIdThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
})

export const getApiV1BooksBookIdThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ThumbnailBookDtoSchema)),
})

export const postApiV1BooksBookIdThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      selected: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
  response: Schema.toStandardSchemaV1(ThumbnailBookDtoSchema),
})

export const getApiV1BooksBookIdThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bookId: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const deleteApiV1BooksBookIdThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bookId: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const putApiV1BooksBookIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bookId: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const getApiV1ClaimHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ClaimStatusSchema),
})

export const postApiV1ClaimHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-komga-email': Schema.String,
      'x-komga-password': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const deleteApiV1ClientSettingsGlobalHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const patchApiV1ClientSettingsGlobalHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, ClientSettingGlobalUpdateDtoSchema)),
})

export const getApiV1ClientSettingsGlobalListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, ClientSettingDtoSchema)),
})

export const deleteApiV1ClientSettingsUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const patchApiV1ClientSettingsUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, ClientSettingUserUpdateDtoSchema)),
})

export const getApiV1ClientSettingsUserListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, ClientSettingDtoSchema)),
})

export const getApiV1CollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageCollectionDtoSchema),
})

export const postApiV1CollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CollectionCreationDtoSchema),
  response: Schema.toStandardSchemaV1(CollectionDtoSchema),
})

export const getApiV1CollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CollectionDtoSchema),
})

export const deleteApiV1CollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchApiV1CollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionUpdateDtoSchema),
})

export const getApiV1CollectionsIdSeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          ),
        ),
      ),
      read_status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS']))),
        ),
      ),
      publisher: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      language: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      genre: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tag: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      age_rating: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      release_year: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      complete: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      author: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageSeriesDtoSchema),
})

export const getApiV1CollectionsIdThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV1CollectionsIdThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ThumbnailSeriesCollectionDtoSchema)),
})

export const postApiV1CollectionsIdThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      selected: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
  response: Schema.toStandardSchemaV1(ThumbnailSeriesCollectionDtoSchema),
})

export const getApiV1CollectionsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const deleteApiV1CollectionsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const putApiV1CollectionsIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const postApiV1FilesystemHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DirectoryRequestDtoSchema),
  response: Schema.toStandardSchemaV1(DirectoryListingDtoSchema),
})

export const getApiV1FontsFamiliesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const getApiV1FontsResourceFontFamilyCssHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fontFamily: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getApiV1FontsResourceFontFamilyFontFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fontFamily: Schema.String, fontFile: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getApiV1GenresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const getApiV1HistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageHistoricalEventDtoSchema),
})

export const getApiV1LanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const getApiV1LibrariesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LibraryDtoSchema)),
})

export const postApiV1LibrariesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LibraryCreationDtoSchema),
  response: Schema.toStandardSchemaV1(LibraryDtoSchema),
})

export const getApiV1LibrariesLibraryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })),
  response: Schema.toStandardSchemaV1(LibraryDtoSchema),
})

export const putApiV1LibrariesLibraryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })),
  json: Schema.toStandardSchemaV1(LibraryUpdateDtoSchema),
})

export const deleteApiV1LibrariesLibraryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })),
})

export const patchApiV1LibrariesLibraryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })),
  json: Schema.toStandardSchemaV1(LibraryUpdateDtoSchema),
})

export const postApiV1LibrariesLibraryIdAnalyzeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })),
})

export const postApiV1LibrariesLibraryIdEmptyTrashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })),
})

export const postApiV1LibrariesLibraryIdMetadataRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })),
})

export const postApiV1LibrariesLibraryIdScanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      deep: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getApiV1LoginSetCookieHandler = defineHandler({})

export const getApiV1Oauth2ProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OAuth2ClientDtoSchema)),
})

export const getApiV1PageHashesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagePageHashKnownDtoSchema),
})

export const putApiV1PageHashesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PageHashCreationDtoSchema),
})

export const getApiV1PageHashesUnknownHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagePageHashUnknownDtoSchema),
})

export const getApiV1PageHashesUnknownPageHashThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pageHash: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiV1PageHashesPageHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pageHash: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagePageHashMatchDtoSchema),
})

export const postApiV1PageHashesPageHashDeleteAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pageHash: Schema.String })),
})

export const postApiV1PageHashesPageHashDeleteMatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pageHash: Schema.String })),
  json: Schema.toStandardSchemaV1(PageHashMatchDtoSchema),
})

export const getApiV1PageHashesPageHashThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pageHash: Schema.String })),
})

export const getApiV1PublishersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const getApiV1ReadlistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageReadListDtoSchema),
})

export const postApiV1ReadlistsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReadListCreationDtoSchema),
  response: Schema.toStandardSchemaV1(ReadListDtoSchema),
})

export const postApiV1ReadlistsMatchComicrackHandler = defineHandler({
  form: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
  response: Schema.toStandardSchemaV1(ReadListRequestMatchDtoSchema),
})

export const getApiV1ReadlistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ReadListDtoSchema),
})

export const deleteApiV1ReadlistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchApiV1ReadlistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ReadListUpdateDtoSchema),
})

export const getApiV1ReadlistsIdBooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      read_status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS']))),
        ),
      ),
      tag: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      media_status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          ),
        ),
      ),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      author: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageBookDtoSchema),
})

export const getApiV1ReadlistsIdBooksBookIdNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(BookDtoSchema),
})

export const getApiV1ReadlistsIdBooksBookIdPreviousHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bookId: Schema.String })),
  response: Schema.toStandardSchemaV1(BookDtoSchema),
})

export const getApiV1ReadlistsIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StreamingResponseBodySchema),
})

export const getApiV1ReadlistsIdReadProgressTachiyomiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TachiyomiReadProgressDtoSchema),
})

export const putApiV1ReadlistsIdReadProgressTachiyomiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(TachiyomiReadProgressUpdateDtoSchema),
})

export const getApiV1ReadlistsIdThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV1ReadlistsIdThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ThumbnailReadListDtoSchema)),
})

export const postApiV1ReadlistsIdThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      selected: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
  response: Schema.toStandardSchemaV1(ThumbnailReadListDtoSchema),
})

export const getApiV1ReadlistsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const deleteApiV1ReadlistsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const putApiV1ReadlistsIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const getApiV1ReleasesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ReleaseDtoSchema)),
})

export const getApiV1SeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          ),
        ),
      ),
      read_status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS']))),
        ),
      ),
      publisher: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      language: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      genre: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tag: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      age_rating: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      release_year: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sharing_label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      complete: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      oneshot: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search_regex: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      author: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageSeriesDtoSchema),
})

export const getApiV1SeriesAlphabeticalGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          ),
        ),
      ),
      read_status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS']))),
        ),
      ),
      publisher: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      language: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      genre: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tag: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      age_rating: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      release_year: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sharing_label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      complete: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      oneshot: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search_regex: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupCountDtoSchema)),
})

export const getApiV1SeriesLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      oneshot: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageSeriesDtoSchema),
})

export const postApiV1SeriesListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SeriesSearchSchema),
  response: Schema.toStandardSchemaV1(PageSeriesDtoSchema),
})

export const postApiV1SeriesListAlphabeticalGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SeriesSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupCountDtoSchema)),
})

export const getApiV1SeriesNewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      oneshot: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageSeriesDtoSchema),
})

export const getApiV1SeriesReleaseDatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const getApiV1SeriesUpdatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      oneshot: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageSeriesDtoSchema),
})

export const getApiV1SeriesSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
  response: Schema.toStandardSchemaV1(SeriesDtoSchema),
})

export const postApiV1SeriesSeriesIdAnalyzeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
})

export const getApiV1SeriesSeriesIdBooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      media_status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          ),
        ),
      ),
      read_status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS']))),
        ),
      ),
      tag: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      author: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageBookDtoSchema),
})

export const getApiV1SeriesSeriesIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(CollectionDtoSchema)),
})

export const getApiV1SeriesSeriesIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
  response: Schema.toStandardSchemaV1(StreamingResponseBodySchema),
})

export const deleteApiV1SeriesSeriesIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
})

export const patchApiV1SeriesSeriesIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
  json: Schema.toStandardSchemaV1(SeriesMetadataUpdateDtoSchema),
})

export const postApiV1SeriesSeriesIdMetadataRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
})

export const postApiV1SeriesSeriesIdReadProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
})

export const deleteApiV1SeriesSeriesIdReadProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
})

export const getApiV1SeriesSeriesIdThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
})

export const getApiV1SeriesSeriesIdThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ThumbnailSeriesDtoSchema)),
})

export const postApiV1SeriesSeriesIdThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      selected: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
  response: Schema.toStandardSchemaV1(ThumbnailSeriesDtoSchema),
})

export const getApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ seriesId: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const deleteApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ seriesId: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ seriesId: Schema.String, thumbnailId: Schema.String }),
  ),
})

export const getApiV1SettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SettingsDtoSchema),
})

export const patchApiV1SettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SettingsUpdateDtoSchema),
})

export const getApiV1SharingLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const deleteApiV1SyncpointsMeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getApiV1TagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const getApiV1TagsBookHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      series_id: Schema.optionalKey(Schema.String),
      readlist_id: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const getApiV1TagsSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(Schema.String),
      collection_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const deleteApiV1TasksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const postApiV1TransientBooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScanRequestDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(TransientBookDtoSchema)),
})

export const postApiV1TransientBooksIdAnalyzeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TransientBookDtoSchema),
})

export const getApiV1TransientBooksIdPagesPageNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2AgeRatingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageIntegerSchema),
})

export const getApiV2AuthorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      series_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      readlist_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageAuthorDtoSchema),
})

export const getApiV2AuthorsNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      series_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      readlist_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageStringSchema),
})

export const getApiV2AuthorsRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      series_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      readlist_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageStringSchema),
})

export const getApiV2GenresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageStringSchema),
})

export const getApiV2LanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageStringSchema),
})

export const getApiV2PublishersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageStringSchema),
})

export const getApiV2SeriesReleaseYearsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageStringSchema),
})

export const getApiV2SeriesSeriesIdReadProgressTachiyomiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
  response: Schema.toStandardSchemaV1(TachiyomiReadProgressV2DtoSchema),
})

export const putApiV2SeriesSeriesIdReadProgressTachiyomiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })),
  json: Schema.toStandardSchemaV1(TachiyomiReadProgressUpdateV2DtoSchema),
})

export const getApiV2SharingLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageStringSchema),
})

export const getApiV2TagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      series_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      readlist_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      include: Schema.optionalKey(Schema.Literals(['SERIES', 'BOOK', 'BOTH'])),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageStringSchema),
})

export const getApiV2UsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UserDtoSchema)),
})

export const postApiV2UsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserCreationDtoSchema),
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const getApiV2UsersAuthenticationActivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageAuthenticationActivityDtoSchema),
})

export const getApiV2UsersMeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'remember-me': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const getApiV2UsersMeApiKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ApiKeyDtoSchema)),
})

export const postApiV2UsersMeApiKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiKeyRequestDtoSchema),
  response: Schema.toStandardSchemaV1(ApiKeyDtoSchema),
})

export const deleteApiV2UsersMeApiKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String })),
})

export const getApiV2UsersMeAuthenticationActivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageAuthenticationActivityDtoSchema),
})

export const patchApiV2UsersMePasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordUpdateDtoSchema),
})

export const deleteApiV2UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchApiV2UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UserUpdateDtoSchema),
})

export const getApiV2UsersIdAuthenticationActivityLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ apikey_id: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AuthenticationActivityDtoSchema),
})

export const patchApiV2UsersIdPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PasswordUpdateDtoSchema),
})

export const getApiV3NotableEntitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      kind: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      series_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      readlist_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageResponseNotableEntityDtoSchema),
})

export const getApiV3NotableEntitiesKindsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      series_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      readlist_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageResponseStringSchema),
})

export const getApiV3NotableEntitiesNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      kind: Schema.optionalKey(Schema.String),
      library_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      series_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      readlist_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      unpaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageResponseStringSchema),
})
