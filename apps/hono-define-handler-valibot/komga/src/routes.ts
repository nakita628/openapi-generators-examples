import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AgeRestrictionDtoSchema = v.object({
  age: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  restriction: v.picklist(['ALLOW_ONLY', 'EXCLUDE']),
})

export type AgeRestrictionDto = v.InferOutput<typeof AgeRestrictionDtoSchema>

export const AgeRestrictionUpdateDtoSchema = v.object({
  age: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  restriction: v.picklist(['ALLOW_ONLY', 'EXCLUDE', 'NONE']),
})

export type AgeRestrictionUpdateDto = v.InferOutput<typeof AgeRestrictionUpdateDtoSchema>

export const AlternateTitleDtoSchema = v.object({ label: v.string(), title: v.string() })

export type AlternateTitleDto = v.InferOutput<typeof AlternateTitleDtoSchema>

export const AlternateTitleUpdateDtoSchema = v.object({
  label: v.pipe(v.string(), v.minCodePoints(1)),
  title: v.pipe(v.string(), v.minCodePoints(1)),
})

export type AlternateTitleUpdateDto = v.InferOutput<typeof AlternateTitleUpdateDtoSchema>

export const ApiKeyDtoSchema = v.object({
  comment: v.string(),
  createdDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: v.string(),
  key: v.string(),
  lastModifiedDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  userId: v.string(),
})

export type ApiKeyDto = v.InferOutput<typeof ApiKeyDtoSchema>

export const ApiKeyRequestDtoSchema = v.object({ comment: v.pipe(v.string(), v.minCodePoints(1)) })

export type ApiKeyRequestDto = v.InferOutput<typeof ApiKeyRequestDtoSchema>

export const AuthenticationActivityDtoSchema = v.object({
  apiKeyComment: v.optional(v.string()),
  apiKeyId: v.optional(v.string()),
  dateTime: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: v.optional(v.string()),
  error: v.optional(v.string()),
  ip: v.optional(v.string()),
  source: v.optional(v.string()),
  success: v.boolean(),
  userAgent: v.optional(v.string()),
  userId: v.optional(v.string()),
})

export type AuthenticationActivityDto = v.InferOutput<typeof AuthenticationActivityDtoSchema>

export const AuthorDtoSchema = v.object({ name: v.string(), role: v.string() })

export type AuthorDto = v.InferOutput<typeof AuthorDtoSchema>

export const AuthorUpdateDtoSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  role: v.pipe(v.string(), v.minCodePoints(1)),
})

export type AuthorUpdateDto = v.InferOutput<typeof AuthorUpdateDtoSchema>

export const MediaDtoSchema = v.object({
  comment: v.string(),
  epubDivinaCompatible: v.boolean(),
  epubIsKepub: v.boolean(),
  mediaProfile: v.string(),
  mediaType: v.string(),
  pagesCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  status: v.string(),
})

export type MediaDto = v.InferOutput<typeof MediaDtoSchema>

export const WebLinkDtoSchema = v.object({ label: v.string(), url: v.string() })

export type WebLinkDto = v.InferOutput<typeof WebLinkDtoSchema>

export const NotableEntityDtoSchema = v.object({ kind: v.string(), name: v.string() })

export type NotableEntityDto = v.InferOutput<typeof NotableEntityDtoSchema>

export const BookMetadataDtoSchema = v.object({
  authors: v.array(AuthorDtoSchema),
  authorsLock: v.boolean(),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  isbn: v.string(),
  isbnLock: v.boolean(),
  lastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  links: v.array(WebLinkDtoSchema),
  linksLock: v.boolean(),
  notableEntities: v.array(NotableEntityDtoSchema),
  notableEntitiesLock: v.boolean(),
  number: v.string(),
  numberLock: v.boolean(),
  numberSort: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
  numberSortLock: v.boolean(),
  releaseDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  releaseDateLock: v.boolean(),
  summary: v.string(),
  summaryLock: v.boolean(),
  tags: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  tagsLock: v.boolean(),
  title: v.string(),
  titleLock: v.boolean(),
})

export type BookMetadataDto = v.InferOutput<typeof BookMetadataDtoSchema>

export const ReadProgressDtoSchema = v.object({
  completed: v.boolean(),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deviceId: v.string(),
  deviceName: v.string(),
  lastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  readDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ReadProgressDto = v.InferOutput<typeof ReadProgressDtoSchema>

export const BookDtoSchema = v.object({
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted: v.boolean(),
  fileHash: v.string(),
  fileLastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: v.string(),
  lastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  libraryId: v.string(),
  media: MediaDtoSchema,
  metadata: BookMetadataDtoSchema,
  name: v.string(),
  number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  oneshot: v.boolean(),
  readProgress: v.optional(ReadProgressDtoSchema),
  seriesId: v.string(),
  seriesTitle: v.string(),
  size: v.string(),
  sizeBytes: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  url: v.string(),
})

export type BookDto = v.InferOutput<typeof BookDtoSchema>

export const BookImportDtoSchema = v.object({
  destinationName: v.optional(v.string()),
  seriesId: v.string(),
  sourceFile: v.string(),
  upgradeBookId: v.optional(v.string()),
})

export type BookImportDto = v.InferOutput<typeof BookImportDtoSchema>

export const BookImportBatchDtoSchema = v.object({
  books: v.array(BookImportDtoSchema),
  copyMode: v.picklist(['MOVE', 'COPY', 'HARDLINK']),
})

export type BookImportBatchDto = v.InferOutput<typeof BookImportBatchDtoSchema>

export const BookMetadataAggregationDtoSchema = v.object({
  authors: v.array(AuthorDtoSchema),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  notableEntities: v.array(NotableEntityDtoSchema),
  releaseDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  summary: v.string(),
  summaryNumber: v.string(),
  tags: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type BookMetadataAggregationDto = v.InferOutput<typeof BookMetadataAggregationDtoSchema>

export const WebLinkUpdateDtoSchema = v.object({
  label: v.pipe(v.string(), v.minCodePoints(1)),
  url: v.optional(v.string()),
})

export type WebLinkUpdateDto = v.InferOutput<typeof WebLinkUpdateDtoSchema>

export const NotableEntityUpdateDtoSchema = v.object({
  kind: v.pipe(v.string(), v.minCodePoints(1)),
  name: v.pipe(v.string(), v.minCodePoints(1)),
})

export type NotableEntityUpdateDto = v.InferOutput<typeof NotableEntityUpdateDtoSchema>

export const BookMetadataUpdateDtoSchema = v.pipe(
  v.partial(
    v.object({
      authors: v.array(AuthorUpdateDtoSchema),
      authorsLock: v.boolean(),
      isbn: v.string(),
      isbnLock: v.boolean(),
      links: v.array(WebLinkUpdateDtoSchema),
      linksLock: v.boolean(),
      notableEntities: v.array(NotableEntityUpdateDtoSchema),
      notableEntitiesLock: v.boolean(),
      number: v.string(),
      numberLock: v.boolean(),
      numberSort: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      numberSortLock: v.boolean(),
      releaseDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      releaseDateLock: v.boolean(),
      summary: v.string(),
      summaryLock: v.boolean(),
      tags: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      tagsLock: v.boolean(),
      title: v.string(),
      titleLock: v.boolean(),
    }),
  ),
  v.description(
    "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
  ),
)

export type BookMetadataUpdateDto = v.InferOutput<typeof BookMetadataUpdateDtoSchema>

export const SearchOperatorIsSchema = v.object({ value: v.any() })

export type SearchOperatorIs = v.InferOutput<typeof SearchOperatorIsSchema>

export const SearchOperatorIsNotSchema = v.object({ value: v.any() })

export type SearchOperatorIsNot = v.InferOutput<typeof SearchOperatorIsNotSchema>

export const SearchOperatorEqualityStringSchema = v.union([
  v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
  v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
])

export type SearchOperatorEqualityString = v.InferOutput<typeof SearchOperatorEqualityStringSchema>

export const SearchConditionLibraryIdSchema = v.object({
  libraryId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionLibraryId = v.InferOutput<typeof SearchConditionLibraryIdSchema>

export const SearchConditionReadListIdSchema = v.object({
  readListId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionReadListId = v.InferOutput<typeof SearchConditionReadListIdSchema>

export const SearchConditionSeriesIdSchema = v.object({
  seriesId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionSeriesId = v.InferOutput<typeof SearchConditionSeriesIdSchema>

type SearchOperatorBooleanType =
  | v.InferOutput<typeof SearchOperatorIsTrueSchema>
  | v.InferOutput<typeof SearchOperatorIsFalseSchema>

export const SearchOperatorBooleanSchema: v.GenericSchema<SearchOperatorBooleanType> = v.union([
  v.intersect([
    v.lazy(() => SearchOperatorIsTrueSchema),
    v.object({ operator: v.literal('isTrue') }),
  ]),
  v.intersect([
    v.lazy(() => SearchOperatorIsFalseSchema),
    v.object({ operator: v.literal('isFalse') }),
  ]),
])

export type SearchOperatorBoolean = v.InferOutput<typeof SearchOperatorBooleanSchema>

type SearchOperatorIsTrueType = v.InferOutput<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsTrueSchema: v.GenericSchema<SearchOperatorIsTrueType> = v.lazy(
  () => SearchOperatorBooleanSchema,
)

export type SearchOperatorIsTrue = v.InferOutput<typeof SearchOperatorIsTrueSchema>

type SearchOperatorIsFalseType = v.InferOutput<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsFalseSchema: v.GenericSchema<SearchOperatorIsFalseType> = v.lazy(
  () => SearchOperatorBooleanSchema,
)

export type SearchOperatorIsFalse = v.InferOutput<typeof SearchOperatorIsFalseSchema>

export const SearchConditionDeletedSchema = v.object({ deleted: SearchOperatorBooleanSchema })

export type SearchConditionDeleted = v.InferOutput<typeof SearchConditionDeletedSchema>

export const SearchConditionOneShotSchema = v.object({ oneShot: SearchOperatorBooleanSchema })

export type SearchConditionOneShot = v.InferOutput<typeof SearchConditionOneShotSchema>

export const SearchOperatorBeginsWithSchema = v.object({ value: v.string() })

export type SearchOperatorBeginsWith = v.InferOutput<typeof SearchOperatorBeginsWithSchema>

export const SearchOperatorDoesNotBeginWithSchema = v.object({ value: v.string() })

export type SearchOperatorDoesNotBeginWith = v.InferOutput<
  typeof SearchOperatorDoesNotBeginWithSchema
>

export const SearchOperatorContainsSchema = v.object({ value: v.string() })

export type SearchOperatorContains = v.InferOutput<typeof SearchOperatorContainsSchema>

export const SearchOperatorDoesNotContainSchema = v.object({ value: v.string() })

export type SearchOperatorDoesNotContain = v.InferOutput<typeof SearchOperatorDoesNotContainSchema>

export const SearchOperatorEndsWithSchema = v.object({ value: v.string() })

export type SearchOperatorEndsWith = v.InferOutput<typeof SearchOperatorEndsWithSchema>

export const SearchOperatorDoesNotEndWithSchema = v.object({ value: v.string() })

export type SearchOperatorDoesNotEndWith = v.InferOutput<typeof SearchOperatorDoesNotEndWithSchema>

export const SearchOperatorStringSchema = v.union([
  v.intersect([SearchOperatorBeginsWithSchema, v.object({ operator: v.literal('beginsWith') })]),
  v.intersect([
    SearchOperatorDoesNotBeginWithSchema,
    v.object({ operator: v.literal('doesNotBeginWith') }),
  ]),
  v.intersect([SearchOperatorContainsSchema, v.object({ operator: v.literal('contains') })]),
  v.intersect([
    SearchOperatorDoesNotContainSchema,
    v.object({ operator: v.literal('doesNotContain') }),
  ]),
  v.intersect([SearchOperatorEndsWithSchema, v.object({ operator: v.literal('endsWith') })]),
  v.intersect([
    SearchOperatorDoesNotEndWithSchema,
    v.object({ operator: v.literal('doesNotEndWith') }),
  ]),
  v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
  v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
])

export type SearchOperatorString = v.InferOutput<typeof SearchOperatorStringSchema>

export const SearchConditionTitleSchema = v.object({ title: SearchOperatorStringSchema })

export type SearchConditionTitle = v.InferOutput<typeof SearchConditionTitleSchema>

export const SearchOperatorBeforeSchema = v.object({
  dateTime: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SearchOperatorBefore = v.InferOutput<typeof SearchOperatorBeforeSchema>

export const SearchOperatorAfterSchema = v.object({
  dateTime: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SearchOperatorAfter = v.InferOutput<typeof SearchOperatorAfterSchema>

export const SearchOperatorIsInTheLastSchema = v.object({ duration: v.string() })

export type SearchOperatorIsInTheLast = v.InferOutput<typeof SearchOperatorIsInTheLastSchema>

export const SearchOperatorIsNotInTheLastSchema = v.object({ duration: v.string() })

export type SearchOperatorIsNotInTheLast = v.InferOutput<typeof SearchOperatorIsNotInTheLastSchema>

type SearchOperatorDateType =
  | v.InferOutput<typeof SearchOperatorBeforeSchema>
  | v.InferOutput<typeof SearchOperatorAfterSchema>
  | v.InferOutput<typeof SearchOperatorIsInTheLastSchema>
  | v.InferOutput<typeof SearchOperatorIsNotInTheLastSchema>
  | v.InferOutput<typeof SearchOperatorIsNullSchema>
  | v.InferOutput<typeof SearchOperatorIsNotNullSchema>

export const SearchOperatorDateSchema: v.GenericSchema<SearchOperatorDateType> = v.union([
  v.intersect([SearchOperatorBeforeSchema, v.object({ operator: v.literal('before') })]),
  v.intersect([SearchOperatorAfterSchema, v.object({ operator: v.literal('after') })]),
  v.intersect([SearchOperatorIsInTheLastSchema, v.object({ operator: v.literal('isInTheLast') })]),
  v.intersect([
    SearchOperatorIsNotInTheLastSchema,
    v.object({ operator: v.literal('isNotInTheLast') }),
  ]),
  v.intersect([
    v.lazy(() => SearchOperatorIsNullSchema),
    v.object({ operator: v.literal('isNull') }),
  ]),
  v.intersect([
    v.lazy(() => SearchOperatorIsNotNullSchema),
    v.object({ operator: v.literal('isNotNull') }),
  ]),
])

export type SearchOperatorDate = v.InferOutput<typeof SearchOperatorDateSchema>

type SearchOperatorIsNullType = v.InferOutput<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNullSchema: v.GenericSchema<SearchOperatorIsNullType> = v.lazy(
  () => SearchOperatorDateSchema,
)

export type SearchOperatorIsNull = v.InferOutput<typeof SearchOperatorIsNullSchema>

type SearchOperatorIsNotNullType = v.InferOutput<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNotNullSchema: v.GenericSchema<SearchOperatorIsNotNullType> = v.lazy(
  () => SearchOperatorDateSchema,
)

export type SearchOperatorIsNotNull = v.InferOutput<typeof SearchOperatorIsNotNullSchema>

export const SearchConditionReleaseDateSchema = v.object({ releaseDate: SearchOperatorDateSchema })

export type SearchConditionReleaseDate = v.InferOutput<typeof SearchConditionReleaseDateSchema>

export const SearchOperatorGreaterThanSchema = v.object({ value: v.any() })

export type SearchOperatorGreaterThan = v.InferOutput<typeof SearchOperatorGreaterThanSchema>

export const SearchOperatorLessThanSchema = v.object({ value: v.any() })

export type SearchOperatorLessThan = v.InferOutput<typeof SearchOperatorLessThanSchema>

type SearchOperatorEqualityNullableStringType =
  | v.InferOutput<typeof SearchOperatorIsSchema>
  | v.InferOutput<typeof SearchOperatorIsNotSchema>
  | v.InferOutput<typeof SearchOperatorIsNullTSchema>
  | v.InferOutput<typeof SearchOperatorIsNotNullTSchema>

export const SearchOperatorEqualityNullableStringSchema: v.GenericSchema<SearchOperatorEqualityNullableStringType> =
  v.union([
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
    v.intersect([
      v.lazy(() => SearchOperatorIsNullTSchema),
      v.object({ operator: v.literal('isNull') }),
    ]),
    v.intersect([
      v.lazy(() => SearchOperatorIsNotNullTSchema),
      v.object({ operator: v.literal('isNotNull') }),
    ]),
  ])

export type SearchOperatorEqualityNullableString = v.InferOutput<
  typeof SearchOperatorEqualityNullableStringSchema
>

type SearchOperatorIsNullTType = v.InferOutput<typeof SearchOperatorNumericNullableIntegerSchema> &
  v.InferOutput<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNullTSchema: v.GenericSchema<SearchOperatorIsNullTType> = v.intersect([
  v.lazy(() => SearchOperatorNumericNullableIntegerSchema),
  v.lazy(() => SearchOperatorEqualityNullableStringSchema),
])

export type SearchOperatorIsNullT = v.InferOutput<typeof SearchOperatorIsNullTSchema>

type SearchOperatorNumericNullableIntegerType =
  | v.InferOutput<typeof SearchOperatorGreaterThanSchema>
  | v.InferOutput<typeof SearchOperatorLessThanSchema>
  | v.InferOutput<typeof SearchOperatorIsNullTSchema>
  | v.InferOutput<typeof SearchOperatorIsNotNullTSchema>
  | v.InferOutput<typeof SearchOperatorIsSchema>
  | v.InferOutput<typeof SearchOperatorIsNotSchema>

export const SearchOperatorNumericNullableIntegerSchema: v.GenericSchema<SearchOperatorNumericNullableIntegerType> =
  v.union([
    v.intersect([
      SearchOperatorGreaterThanSchema,
      v.object({ operator: v.literal('greaterThan') }),
    ]),
    v.intersect([SearchOperatorLessThanSchema, v.object({ operator: v.literal('lessThan') })]),
    v.intersect([
      v.lazy(() => SearchOperatorIsNullTSchema),
      v.object({ operator: v.literal('isNull') }),
    ]),
    v.intersect([
      v.lazy(() => SearchOperatorIsNotNullTSchema),
      v.object({ operator: v.literal('isNotNull') }),
    ]),
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
  ])

export type SearchOperatorNumericNullableInteger = v.InferOutput<
  typeof SearchOperatorNumericNullableIntegerSchema
>

type SearchOperatorIsNotNullTType = v.InferOutput<
  typeof SearchOperatorNumericNullableIntegerSchema
> &
  v.InferOutput<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNotNullTSchema: v.GenericSchema<SearchOperatorIsNotNullTType> =
  v.intersect([
    v.lazy(() => SearchOperatorNumericNullableIntegerSchema),
    v.lazy(() => SearchOperatorEqualityNullableStringSchema),
  ])

export type SearchOperatorIsNotNullT = v.InferOutput<typeof SearchOperatorIsNotNullTSchema>

export const SearchConditionTagSchema = v.object({
  tag: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionTag = v.InferOutput<typeof SearchConditionTagSchema>

export const SearchOperatorNumericTFloatSchema = v.union([
  v.intersect([SearchOperatorGreaterThanSchema, v.object({ operator: v.literal('greaterThan') })]),
  v.intersect([SearchOperatorLessThanSchema, v.object({ operator: v.literal('lessThan') })]),
  v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
  v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
])

export type SearchOperatorNumericTFloat = v.InferOutput<typeof SearchOperatorNumericTFloatSchema>

export const SearchConditionNumberSortSchema = v.object({
  numberSort: SearchOperatorNumericTFloatSchema,
})

export type SearchConditionNumberSort = v.InferOutput<typeof SearchConditionNumberSortSchema>

export const SearchOperatorEqualityReadStatusSchema = v.union([
  v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
  v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
])

export type SearchOperatorEqualityReadStatus = v.InferOutput<
  typeof SearchOperatorEqualityReadStatusSchema
>

export const SearchConditionReadStatusSchema = v.object({
  readStatus: SearchOperatorEqualityReadStatusSchema,
})

export type SearchConditionReadStatus = v.InferOutput<typeof SearchConditionReadStatusSchema>

export const SearchOperatorEqualityStatusSchema = v.union([
  v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
  v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
])

export type SearchOperatorEqualityStatus = v.InferOutput<typeof SearchOperatorEqualityStatusSchema>

export const SearchConditionMediaStatusSchema = v.object({
  mediaStatus: SearchOperatorEqualityStatusSchema,
})

export type SearchConditionMediaStatus = v.InferOutput<typeof SearchConditionMediaStatusSchema>

export const SearchOperatorEqualityMediaProfileSchema = v.union([
  v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
  v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
])

export type SearchOperatorEqualityMediaProfile = v.InferOutput<
  typeof SearchOperatorEqualityMediaProfileSchema
>

export const SearchConditionMediaProfileSchema = v.object({
  mediaProfile: SearchOperatorEqualityMediaProfileSchema,
})

export type SearchConditionMediaProfile = v.InferOutput<typeof SearchConditionMediaProfileSchema>

export const SearchOperatorEqualityAuthorMatchSchema = v.union([
  v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
  v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
])

export type SearchOperatorEqualityAuthorMatch = v.InferOutput<
  typeof SearchOperatorEqualityAuthorMatchSchema
>

export const SearchConditionAuthorSchema = v.object({
  author: SearchOperatorEqualityAuthorMatchSchema,
})

export type SearchConditionAuthor = v.InferOutput<typeof SearchConditionAuthorSchema>

export const SearchOperatorEqualityNotableEntityMatchSchema = v.union([
  v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
  v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
])

export type SearchOperatorEqualityNotableEntityMatch = v.InferOutput<
  typeof SearchOperatorEqualityNotableEntityMatchSchema
>

export const SearchConditionNotableEntitySchema = v.object({
  notableEntity: SearchOperatorEqualityNotableEntityMatchSchema,
})

export type SearchConditionNotableEntity = v.InferOutput<typeof SearchConditionNotableEntitySchema>

export const SearchOperatorEqualityPosterMatchSchema = v.union([
  v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
  v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
])

export type SearchOperatorEqualityPosterMatch = v.InferOutput<
  typeof SearchOperatorEqualityPosterMatchSchema
>

export const SearchConditionPosterSchema = v.object({
  poster: SearchOperatorEqualityPosterMatchSchema,
})

export type SearchConditionPoster = v.InferOutput<typeof SearchConditionPosterSchema>

type SearchConditionBookType =
  | v.InferOutput<typeof SearchConditionAnyOfBookSchema>
  | v.InferOutput<typeof SearchConditionAllOfBookSchema>
  | v.InferOutput<typeof SearchConditionLibraryIdSchema>
  | v.InferOutput<typeof SearchConditionReadListIdSchema>
  | v.InferOutput<typeof SearchConditionSeriesIdSchema>
  | v.InferOutput<typeof SearchConditionDeletedSchema>
  | v.InferOutput<typeof SearchConditionOneShotSchema>
  | v.InferOutput<typeof SearchConditionTitleSchema>
  | v.InferOutput<typeof SearchConditionReleaseDateSchema>
  | v.InferOutput<typeof SearchConditionTagSchema>
  | v.InferOutput<typeof SearchConditionNumberSortSchema>
  | v.InferOutput<typeof SearchConditionReadStatusSchema>
  | v.InferOutput<typeof SearchConditionMediaStatusSchema>
  | v.InferOutput<typeof SearchConditionMediaProfileSchema>
  | v.InferOutput<typeof SearchConditionAuthorSchema>
  | v.InferOutput<typeof SearchConditionNotableEntitySchema>
  | v.InferOutput<typeof SearchConditionPosterSchema>

export const SearchConditionBookSchema: v.GenericSchema<SearchConditionBookType> = v.union([
  v.lazy(() => SearchConditionAnyOfBookSchema),
  v.lazy(() => SearchConditionAllOfBookSchema),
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

export type SearchConditionBook = v.InferOutput<typeof SearchConditionBookSchema>

type SearchConditionAnyOfBookType = { anyOf: v.InferOutput<typeof SearchConditionBookSchema>[] }

export const SearchConditionAnyOfBookSchema: v.GenericSchema<SearchConditionAnyOfBookType> =
  v.object({ anyOf: v.array(v.lazy(() => SearchConditionBookSchema)) })

export type SearchConditionAnyOfBook = v.InferOutput<typeof SearchConditionAnyOfBookSchema>

type SearchConditionAllOfBookType = { allOf: v.InferOutput<typeof SearchConditionBookSchema>[] }

export const SearchConditionAllOfBookSchema: v.GenericSchema<SearchConditionAllOfBookType> =
  v.object({ allOf: v.array(v.lazy(() => SearchConditionBookSchema)) })

export type SearchConditionAllOfBook = v.InferOutput<typeof SearchConditionAllOfBookSchema>

export const BookSearchSchema = v.partial(
  v.object({ condition: SearchConditionBookSchema, fullTextSearch: v.string() }),
)

export type BookSearch = v.InferOutput<typeof BookSearchSchema>

export const ClaimStatusSchema = v.object({ isClaimed: v.boolean() })

export type ClaimStatus = v.InferOutput<typeof ClaimStatusSchema>

export const ClientSettingDtoSchema = v.object({
  allowUnauthorized: v.optional(v.boolean()),
  value: v.string(),
})

export type ClientSettingDto = v.InferOutput<typeof ClientSettingDtoSchema>

export const ClientSettingGlobalUpdateDtoSchema = v.object({
  allowUnauthorized: v.boolean(),
  value: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ClientSettingGlobalUpdateDto = v.InferOutput<typeof ClientSettingGlobalUpdateDtoSchema>

export const ClientSettingUserUpdateDtoSchema = v.object({
  value: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ClientSettingUserUpdateDto = v.InferOutput<typeof ClientSettingUserUpdateDtoSchema>

export const CollectionCreationDtoSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  ordered: v.boolean(),
  seriesIds: v.pipe(v.array(v.string()), v.minLength(1)),
})

export type CollectionCreationDto = v.InferOutput<typeof CollectionCreationDtoSchema>

export const CollectionDtoSchema = v.object({
  createdDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  filtered: v.boolean(),
  id: v.string(),
  lastModifiedDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: v.string(),
  ordered: v.boolean(),
  seriesIds: v.array(v.string()),
})

export type CollectionDto = v.InferOutput<typeof CollectionDtoSchema>

export const CollectionUpdateDtoSchema = v.partial(
  v.object({ name: v.string(), ordered: v.boolean(), seriesIds: v.array(v.string()) }),
)

export type CollectionUpdateDto = v.InferOutput<typeof CollectionUpdateDtoSchema>

export const PathDtoSchema = v.object({ name: v.string(), path: v.string(), type: v.string() })

export type PathDto = v.InferOutput<typeof PathDtoSchema>

export const DirectoryListingDtoSchema = v.object({
  directories: v.array(PathDtoSchema),
  files: v.array(PathDtoSchema),
  parent: v.optional(v.string()),
})

export type DirectoryListingDto = v.InferOutput<typeof DirectoryListingDtoSchema>

export const DirectoryRequestDtoSchema = v.object({ path: v.string(), showFiles: v.boolean() })

export type DirectoryRequestDto = v.InferOutput<typeof DirectoryRequestDtoSchema>

export const GroupCountDtoSchema = v.object({
  count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  group: v.string(),
})

export type GroupCountDto = v.InferOutput<typeof GroupCountDtoSchema>

export const HistoricalEventDtoSchema = v.object({
  bookId: v.optional(v.string()),
  id: v.string(),
  properties: v.record(v.string(), v.string()),
  seriesId: v.optional(v.string()),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  type: v.string(),
})

export type HistoricalEventDto = v.InferOutput<typeof HistoricalEventDtoSchema>

export const ItemAuthorDtoSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description("Author's name"), v.metadata({ examples: ['gotson'] })),
    url: v.pipe(
      v.string(),
      v.description('URL of a site owned by the author'),
      v.metadata({ examples: ['https://github.com/gotson'] }),
    ),
  }),
)

export type ItemAuthorDto = v.InferOutput<typeof ItemAuthorDtoSchema>

export const KomgaExtensionDtoSchema = v.object({
  read: v.pipe(
    v.boolean(),
    v.description('Whether the current item has been marked read by the current user'),
    v.metadata({ examples: [false] }),
  ),
})

export type KomgaExtensionDto = v.InferOutput<typeof KomgaExtensionDtoSchema>

export const ItemDtoSchema = v.object({
  _komga: v.optional(
    v.pipe(KomgaExtensionDtoSchema, v.description('Additional fields for the item')),
  ),
  author: v.optional(v.pipe(ItemAuthorDtoSchema, v.description('Author of the item'))),
  content_html: v.optional(
    v.pipe(
      v.string(),
      v.description('HTML of the item'),
      v.metadata({ examples: ['<p>A longer text…</p>'] }),
    ),
  ),
  date_modified: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Modification date in RFC 3339 format'),
      v.metadata({ examples: ['2023-12-15T00:00:00Z'] }),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('Unique for that item for that feed over time'),
    v.metadata({ examples: ['https://komga.org/blog/ebook-drop2'] }),
  ),
  summary: v.optional(
    v.pipe(
      v.string(),
      v.description('A plain text sentence or two describing the item'),
      v.metadata({
        examples: ['Version 1.9.0 contains the second feature drop for Ebooks support.'],
      }),
    ),
  ),
  tags: v.pipe(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('Tags describing the item'),
    v.metadata({ examples: ['upgrade', 'komga'] }),
  ),
  title: v.optional(
    v.pipe(
      v.string(),
      v.description('Plain text title'),
      v.metadata({ examples: ['eBook drop 2'] }),
    ),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('URL of the resource described by the item'),
      v.metadata({ examples: ['https://komga.org/blog/ebook-drop2'] }),
    ),
  ),
})

export type ItemDto = v.InferOutput<typeof ItemDtoSchema>

export const JsonFeedDtoSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Provides more detail on what the feed is about'),
        v.metadata({ examples: ['Latest Komga announcements'] }),
      ),
    ),
    home_page_url: v.optional(
      v.pipe(
        v.string(),
        v.description('URL of the resource that the feed describes'),
        v.metadata({ examples: ['https://komga.org/blog'] }),
      ),
    ),
    items: v.array(ItemDtoSchema),
    title: v.pipe(
      v.string(),
      v.description('Name of the feed'),
      v.metadata({ examples: ['Announcements'] }),
    ),
    version: v.pipe(
      v.string(),
      v.description('URL of the version of the format the feed uses'),
      v.metadata({ examples: ['https://jsonfeed.org/version/1'] }),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type JsonFeedDto = v.InferOutput<typeof JsonFeedDtoSchema>

export const LibraryCreationDtoSchema = v.object({
  analyzeDimensions: v.boolean(),
  convertToCbz: v.boolean(),
  emptyTrashAfterScan: v.boolean(),
  hashFiles: v.boolean(),
  hashKoreader: v.boolean(),
  hashPages: v.boolean(),
  importBarcodeIsbn: v.boolean(),
  importComicInfoBook: v.boolean(),
  importComicInfoCollection: v.boolean(),
  importComicInfoReadList: v.boolean(),
  importComicInfoSeries: v.boolean(),
  importComicInfoSeriesAppendVolume: v.boolean(),
  importEpubBook: v.boolean(),
  importEpubSeries: v.boolean(),
  importLocalArtwork: v.boolean(),
  importMylarSeries: v.boolean(),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  oneshotsDirectory: v.optional(v.string()),
  repairExtensions: v.boolean(),
  root: v.pipe(v.string(), v.minCodePoints(1)),
  scanCbx: v.boolean(),
  scanDirectoryExclusions: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  scanEpub: v.boolean(),
  scanForceModifiedTime: v.boolean(),
  scanInterval: v.picklist(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
  scanOnStartup: v.boolean(),
  scanPdf: v.boolean(),
  seriesCover: v.picklist(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
})

export type LibraryCreationDto = v.InferOutput<typeof LibraryCreationDtoSchema>

export const LibraryDtoSchema = v.object({
  analyzeDimensions: v.boolean(),
  convertToCbz: v.boolean(),
  emptyTrashAfterScan: v.boolean(),
  hashFiles: v.boolean(),
  hashKoreader: v.boolean(),
  hashPages: v.boolean(),
  id: v.string(),
  importBarcodeIsbn: v.boolean(),
  importComicInfoBook: v.boolean(),
  importComicInfoCollection: v.boolean(),
  importComicInfoReadList: v.boolean(),
  importComicInfoSeries: v.boolean(),
  importComicInfoSeriesAppendVolume: v.boolean(),
  importEpubBook: v.boolean(),
  importEpubSeries: v.boolean(),
  importLocalArtwork: v.boolean(),
  importMylarSeries: v.boolean(),
  name: v.string(),
  oneshotsDirectory: v.optional(v.string()),
  repairExtensions: v.boolean(),
  root: v.string(),
  scanCbx: v.boolean(),
  scanDirectoryExclusions: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  scanEpub: v.boolean(),
  scanForceModifiedTime: v.boolean(),
  scanInterval: v.picklist(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
  scanOnStartup: v.boolean(),
  scanPdf: v.boolean(),
  seriesCover: v.picklist(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
  unavailable: v.boolean(),
})

export type LibraryDto = v.InferOutput<typeof LibraryDtoSchema>

export const LibraryUpdateDtoSchema = v.pipe(
  v.partial(
    v.object({
      analyzeDimensions: v.boolean(),
      convertToCbz: v.boolean(),
      emptyTrashAfterScan: v.boolean(),
      hashFiles: v.boolean(),
      hashKoreader: v.boolean(),
      hashPages: v.boolean(),
      importBarcodeIsbn: v.boolean(),
      importComicInfoBook: v.boolean(),
      importComicInfoCollection: v.boolean(),
      importComicInfoReadList: v.boolean(),
      importComicInfoSeries: v.boolean(),
      importComicInfoSeriesAppendVolume: v.boolean(),
      importEpubBook: v.boolean(),
      importEpubSeries: v.boolean(),
      importLocalArtwork: v.boolean(),
      importMylarSeries: v.boolean(),
      name: v.string(),
      oneshotsDirectory: v.string(),
      repairExtensions: v.boolean(),
      root: v.string(),
      scanCbx: v.boolean(),
      scanDirectoryExclusions: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      scanEpub: v.boolean(),
      scanForceModifiedTime: v.boolean(),
      scanInterval: v.picklist(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
      scanOnStartup: v.boolean(),
      scanPdf: v.boolean(),
      seriesCover: v.picklist(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
    }),
  ),
  v.description("Fields to update. You can omit fields you don't want to update."),
)

export type LibraryUpdateDto = v.InferOutput<typeof LibraryUpdateDtoSchema>

export const LocationSchema = v.object({
  fragments: v.array(v.string()),
  position: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  progression: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  totalProgression: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
})

export type Location = v.InferOutput<typeof LocationSchema>

export const MediaTypeSchema = v.partial(
  v.object({
    charset: v.string(),
    concrete: v.boolean(),
    parameters: v.record(v.string(), v.string()),
    qualityValue: v.number(),
    subtype: v.string(),
    subtypeSuffix: v.string(),
    type: v.string(),
    wildcardSubtype: v.boolean(),
    wildcardType: v.boolean(),
  }),
)

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const OAuth2ClientDtoSchema = v.object({ name: v.string(), registrationId: v.string() })

export type OAuth2ClientDto = v.InferOutput<typeof OAuth2ClientDtoSchema>

export const SortObjectSchema = v.partial(
  v.object({ empty: v.boolean(), sorted: v.boolean(), unsorted: v.boolean() }),
)

export type SortObject = v.InferOutput<typeof SortObjectSchema>

export const PageableObjectSchema = v.partial(
  v.object({
    offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    paged: v.boolean(),
    sort: SortObjectSchema,
    unpaged: v.boolean(),
  }),
)

export type PageableObject = v.InferOutput<typeof PageableObjectSchema>

export const PageAuthenticationActivityDtoSchema = v.partial(
  v.object({
    content: v.array(AuthenticationActivityDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageAuthenticationActivityDto = v.InferOutput<
  typeof PageAuthenticationActivityDtoSchema
>

export const PageAuthorDtoSchema = v.partial(
  v.object({
    content: v.array(AuthorDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageAuthorDto = v.InferOutput<typeof PageAuthorDtoSchema>

export const PageBookDtoSchema = v.partial(
  v.object({
    content: v.array(BookDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageBookDto = v.InferOutput<typeof PageBookDtoSchema>

export const PageCollectionDtoSchema = v.partial(
  v.object({
    content: v.array(CollectionDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageCollectionDto = v.InferOutput<typeof PageCollectionDtoSchema>

export const PageDtoSchema = v.object({
  fileName: v.string(),
  height: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  mediaType: v.string(),
  number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.string(),
  sizeBytes: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  width: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type PageDto = v.InferOutput<typeof PageDtoSchema>

export const PageHashCreationDtoSchema = v.object({
  action: v.picklist(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE']),
  hash: v.pipe(v.string(), v.minCodePoints(1)),
  size: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type PageHashCreationDto = v.InferOutput<typeof PageHashCreationDtoSchema>

export const PageHashKnownDtoSchema = v.object({
  action: v.picklist(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE']),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleteCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  hash: v.string(),
  lastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  matchCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type PageHashKnownDto = v.InferOutput<typeof PageHashKnownDtoSchema>

export const PageHashMatchDtoSchema = v.object({
  bookId: v.string(),
  fileName: v.string(),
  fileSize: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  mediaType: v.string(),
  pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  url: v.string(),
})

export type PageHashMatchDto = v.InferOutput<typeof PageHashMatchDtoSchema>

export const PageHashUnknownDtoSchema = v.object({
  hash: v.string(),
  matchCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  size: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type PageHashUnknownDto = v.InferOutput<typeof PageHashUnknownDtoSchema>

export const PageHistoricalEventDtoSchema = v.partial(
  v.object({
    content: v.array(HistoricalEventDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageHistoricalEventDto = v.InferOutput<typeof PageHistoricalEventDtoSchema>

export const PageIntegerSchema = v.partial(
  v.object({
    content: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageInteger = v.InferOutput<typeof PageIntegerSchema>

export const PagePageHashKnownDtoSchema = v.partial(
  v.object({
    content: v.array(PageHashKnownDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PagePageHashKnownDto = v.InferOutput<typeof PagePageHashKnownDtoSchema>

export const PagePageHashMatchDtoSchema = v.partial(
  v.object({
    content: v.array(PageHashMatchDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PagePageHashMatchDto = v.InferOutput<typeof PagePageHashMatchDtoSchema>

export const PagePageHashUnknownDtoSchema = v.partial(
  v.object({
    content: v.array(PageHashUnknownDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PagePageHashUnknownDto = v.InferOutput<typeof PagePageHashUnknownDtoSchema>

export const ReadListDtoSchema = v.object({
  bookIds: v.array(v.string()),
  createdDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  filtered: v.boolean(),
  id: v.string(),
  lastModifiedDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: v.string(),
  ordered: v.boolean(),
  summary: v.string(),
})

export type ReadListDto = v.InferOutput<typeof ReadListDtoSchema>

export const PageReadListDtoSchema = v.partial(
  v.object({
    content: v.array(ReadListDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageReadListDto = v.InferOutput<typeof PageReadListDtoSchema>

export const PageResponseNotableEntityDtoSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.array(NotableEntityDtoSchema),
      v.description('List of items contained in the current page'),
    ),
    first: v.pipe(
      v.boolean(),
      v.description('Indicates if the current page is the first page'),
      v.metadata({ examples: [true] }),
    ),
    last: v.pipe(
      v.boolean(),
      v.description('Indicates if the current page is the last page'),
      v.metadata({ examples: [false] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Zero-based page index (0..N)'),
      v.metadata({ examples: [0] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of items requested per page'),
      v.metadata({ examples: [20] }),
    ),
    totalElements: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of elements across all pages'),
      v.metadata({ examples: [105] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of calculated pages'),
      v.metadata({ examples: [6] }),
    ),
  }),
  v.description('Paginated API response container'),
)

export type PageResponseNotableEntityDto = v.InferOutput<typeof PageResponseNotableEntityDtoSchema>

export const PageResponseStringSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.array(v.string()),
      v.description('List of items contained in the current page'),
    ),
    first: v.pipe(
      v.boolean(),
      v.description('Indicates if the current page is the first page'),
      v.metadata({ examples: [true] }),
    ),
    last: v.pipe(
      v.boolean(),
      v.description('Indicates if the current page is the last page'),
      v.metadata({ examples: [false] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Zero-based page index (0..N)'),
      v.metadata({ examples: [0] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of items requested per page'),
      v.metadata({ examples: [20] }),
    ),
    totalElements: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of elements across all pages'),
      v.metadata({ examples: [105] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of calculated pages'),
      v.metadata({ examples: [6] }),
    ),
  }),
  v.description('Paginated API response container'),
)

export type PageResponseString = v.InferOutput<typeof PageResponseStringSchema>

export const SeriesMetadataDtoSchema = v.object({
  ageRating: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  ageRatingLock: v.boolean(),
  alternateTitles: v.array(AlternateTitleDtoSchema),
  alternateTitlesLock: v.boolean(),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  genres: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  genresLock: v.boolean(),
  language: v.string(),
  languageLock: v.boolean(),
  lastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  links: v.array(WebLinkDtoSchema),
  linksLock: v.boolean(),
  publisher: v.string(),
  publisherLock: v.boolean(),
  readingDirection: v.string(),
  readingDirectionLock: v.boolean(),
  sharingLabels: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  sharingLabelsLock: v.boolean(),
  status: v.string(),
  statusLock: v.boolean(),
  summary: v.string(),
  summaryLock: v.boolean(),
  tags: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  tagsLock: v.boolean(),
  title: v.string(),
  titleLock: v.boolean(),
  titleSort: v.string(),
  titleSortLock: v.boolean(),
  totalBookCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalBookCountLock: v.boolean(),
})

export type SeriesMetadataDto = v.InferOutput<typeof SeriesMetadataDtoSchema>

export const SeriesDtoSchema = v.object({
  booksCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  booksInProgressCount: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  booksMetadata: BookMetadataAggregationDtoSchema,
  booksReadCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  booksUnreadCount: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted: v.boolean(),
  fileLastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: v.string(),
  lastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  libraryId: v.string(),
  metadata: SeriesMetadataDtoSchema,
  name: v.string(),
  oneshot: v.boolean(),
  url: v.string(),
})

export type SeriesDto = v.InferOutput<typeof SeriesDtoSchema>

export const PageSeriesDtoSchema = v.partial(
  v.object({
    content: v.array(SeriesDtoSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageSeriesDto = v.InferOutput<typeof PageSeriesDtoSchema>

export const PageStringSchema = v.partial(
  v.object({
    content: v.array(v.string()),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableObjectSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortObjectSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageString = v.InferOutput<typeof PageStringSchema>

export const PasswordUpdateDtoSchema = v.object({
  password: v.pipe(v.string(), v.minCodePoints(1)),
})

export type PasswordUpdateDto = v.InferOutput<typeof PasswordUpdateDtoSchema>

export const R2DeviceSchema = v.object({ id: v.string(), name: v.string() })

export type R2Device = v.InferOutput<typeof R2DeviceSchema>

export const TextSchema = v.partial(
  v.object({ after: v.string(), before: v.string(), highlight: v.string() }),
)

export type Text = v.InferOutput<typeof TextSchema>

export const R2LocatorSchema = v.object({
  href: v.string(),
  koboSpan: v.optional(v.string()),
  locations: v.optional(LocationSchema),
  text: v.optional(TextSchema),
  title: v.optional(v.string()),
  type: v.string(),
})

export type R2Locator = v.InferOutput<typeof R2LocatorSchema>

export const R2PositionsSchema = v.object({
  positions: v.array(R2LocatorSchema),
  total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type R2Positions = v.InferOutput<typeof R2PositionsSchema>

export const R2ProgressionSchema = v.object({
  device: R2DeviceSchema,
  locator: R2LocatorSchema,
  modified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type R2Progression = v.InferOutput<typeof R2ProgressionSchema>

export const ReadListCreationDtoSchema = v.object({
  bookIds: v.pipe(v.array(v.string()), v.minLength(1)),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  ordered: v.boolean(),
  summary: v.string(),
})

export type ReadListCreationDto = v.InferOutput<typeof ReadListCreationDtoSchema>

export const ReadListMatchDtoSchema = v.object({ errorCode: v.string(), name: v.string() })

export type ReadListMatchDto = v.InferOutput<typeof ReadListMatchDtoSchema>

export const ReadListRequestBookDtoSchema = v.object({
  number: v.string(),
  series: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type ReadListRequestBookDto = v.InferOutput<typeof ReadListRequestBookDtoSchema>

export const ReadListRequestBookMatchBookDtoSchema = v.object({
  bookId: v.string(),
  number: v.string(),
  title: v.string(),
})

export type ReadListRequestBookMatchBookDto = v.InferOutput<
  typeof ReadListRequestBookMatchBookDtoSchema
>

export const ReadListRequestBookMatchSeriesDtoSchema = v.object({
  releaseDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  seriesId: v.string(),
  title: v.string(),
})

export type ReadListRequestBookMatchSeriesDto = v.InferOutput<
  typeof ReadListRequestBookMatchSeriesDtoSchema
>

export const ReadListRequestBookMatchDtoSchema = v.object({
  books: v.array(ReadListRequestBookMatchBookDtoSchema),
  series: ReadListRequestBookMatchSeriesDtoSchema,
})

export type ReadListRequestBookMatchDto = v.InferOutput<typeof ReadListRequestBookMatchDtoSchema>

export const ReadListRequestBookMatchesDtoSchema = v.object({
  matches: v.array(ReadListRequestBookMatchDtoSchema),
  request: ReadListRequestBookDtoSchema,
})

export type ReadListRequestBookMatchesDto = v.InferOutput<
  typeof ReadListRequestBookMatchesDtoSchema
>

export const ReadListRequestMatchDtoSchema = v.object({
  errorCode: v.string(),
  readListMatch: ReadListMatchDtoSchema,
  requests: v.array(ReadListRequestBookMatchesDtoSchema),
})

export type ReadListRequestMatchDto = v.InferOutput<typeof ReadListRequestMatchDtoSchema>

export const ReadListUpdateDtoSchema = v.partial(
  v.object({
    bookIds: v.array(v.string()),
    name: v.string(),
    ordered: v.boolean(),
    summary: v.string(),
  }),
)

export type ReadListUpdateDto = v.InferOutput<typeof ReadListUpdateDtoSchema>

export const ReadProgressUpdateDtoSchema = v.pipe(
  v.partial(
    v.object({
      completed: v.boolean(),
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description(
    'page can be omitted if completed is set to true. completed can be omitted, and will be set accordingly depending on the page passed and the total number of pages in the book.',
  ),
)

export type ReadProgressUpdateDto = v.InferOutput<typeof ReadProgressUpdateDtoSchema>

export const ReleaseDtoSchema = v.object({
  description: v.string(),
  latest: v.boolean(),
  preRelease: v.boolean(),
  releaseDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  url: v.string(),
  version: v.string(),
})

export type ReleaseDto = v.InferOutput<typeof ReleaseDtoSchema>

export const ScanRequestDtoSchema = v.object({ path: v.string() })

export type ScanRequestDto = v.InferOutput<typeof ScanRequestDtoSchema>

export const SearchConditionAgeRatingSchema = v.object({
  ageRating: SearchOperatorNumericNullableIntegerSchema,
})

export type SearchConditionAgeRating = v.InferOutput<typeof SearchConditionAgeRatingSchema>

export const SearchConditionCollectionIdSchema = v.object({
  collectionId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionCollectionId = v.InferOutput<typeof SearchConditionCollectionIdSchema>

export const SearchConditionCompleteSchema = v.object({ complete: SearchOperatorBooleanSchema })

export type SearchConditionComplete = v.InferOutput<typeof SearchConditionCompleteSchema>

export const SearchConditionTitleSortSchema = v.object({ titleSort: SearchOperatorStringSchema })

export type SearchConditionTitleSort = v.InferOutput<typeof SearchConditionTitleSortSchema>

export const SearchConditionSharingLabelSchema = v.object({
  sharingLabel: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionSharingLabel = v.InferOutput<typeof SearchConditionSharingLabelSchema>

export const SearchConditionPublisherSchema = v.object({
  publisher: SearchOperatorEqualityStringSchema,
})

export type SearchConditionPublisher = v.InferOutput<typeof SearchConditionPublisherSchema>

export const SearchConditionLanguageSchema = v.object({
  language: SearchOperatorEqualityStringSchema,
})

export type SearchConditionLanguage = v.InferOutput<typeof SearchConditionLanguageSchema>

export const SearchConditionGenreSchema = v.object({
  genre: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionGenre = v.InferOutput<typeof SearchConditionGenreSchema>

export const SearchConditionSeriesStatusSchema = v.object({
  seriesStatus: SearchOperatorEqualityStatusSchema,
})

export type SearchConditionSeriesStatus = v.InferOutput<typeof SearchConditionSeriesStatusSchema>

type SearchConditionAllOfSeriesType = { allOf: v.InferOutput<typeof SearchConditionSeriesSchema>[] }

export const SearchConditionAllOfSeriesSchema: v.GenericSchema<SearchConditionAllOfSeriesType> =
  v.object({ allOf: v.array(v.lazy(() => SearchConditionSeriesSchema)) })

export type SearchConditionAllOfSeries = v.InferOutput<typeof SearchConditionAllOfSeriesSchema>

type SearchConditionSeriesType =
  | v.InferOutput<typeof SearchConditionAnyOfSeriesSchema>
  | v.InferOutput<typeof SearchConditionAllOfSeriesSchema>
  | v.InferOutput<typeof SearchConditionLibraryIdSchema>
  | v.InferOutput<typeof SearchConditionCollectionIdSchema>
  | v.InferOutput<typeof SearchConditionDeletedSchema>
  | v.InferOutput<typeof SearchConditionCompleteSchema>
  | v.InferOutput<typeof SearchConditionOneShotSchema>
  | v.InferOutput<typeof SearchConditionTitleSchema>
  | v.InferOutput<typeof SearchConditionTitleSortSchema>
  | v.InferOutput<typeof SearchConditionReleaseDateSchema>
  | v.InferOutput<typeof SearchConditionTagSchema>
  | v.InferOutput<typeof SearchConditionSharingLabelSchema>
  | v.InferOutput<typeof SearchConditionPublisherSchema>
  | v.InferOutput<typeof SearchConditionLanguageSchema>
  | v.InferOutput<typeof SearchConditionGenreSchema>
  | v.InferOutput<typeof SearchConditionAgeRatingSchema>
  | v.InferOutput<typeof SearchConditionReadStatusSchema>
  | v.InferOutput<typeof SearchConditionSeriesStatusSchema>
  | v.InferOutput<typeof SearchConditionAuthorSchema>
  | v.InferOutput<typeof SearchConditionNotableEntitySchema>

export const SearchConditionSeriesSchema: v.GenericSchema<SearchConditionSeriesType> = v.union([
  v.lazy(() => SearchConditionAnyOfSeriesSchema),
  v.lazy(() => SearchConditionAllOfSeriesSchema),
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

export type SearchConditionSeries = v.InferOutput<typeof SearchConditionSeriesSchema>

type SearchConditionAnyOfSeriesType = { anyOf: v.InferOutput<typeof SearchConditionSeriesSchema>[] }

export const SearchConditionAnyOfSeriesSchema: v.GenericSchema<SearchConditionAnyOfSeriesType> =
  v.object({ anyOf: v.array(v.lazy(() => SearchConditionSeriesSchema)) })

export type SearchConditionAnyOfSeries = v.InferOutput<typeof SearchConditionAnyOfSeriesSchema>

export const SeriesMetadataUpdateDtoSchema = v.pipe(
  v.partial(
    v.object({
      ageRating: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ageRatingLock: v.boolean(),
      alternateTitles: v.array(AlternateTitleUpdateDtoSchema),
      alternateTitlesLock: v.boolean(),
      genres: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      genresLock: v.boolean(),
      language: v.string(),
      languageLock: v.boolean(),
      links: v.array(WebLinkUpdateDtoSchema),
      linksLock: v.boolean(),
      publisher: v.string(),
      publisherLock: v.boolean(),
      readingDirection: v.picklist(['LEFT_TO_RIGHT', 'RIGHT_TO_LEFT', 'VERTICAL', 'WEBTOON']),
      readingDirectionLock: v.boolean(),
      sharingLabels: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      sharingLabelsLock: v.boolean(),
      status: v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS']),
      statusLock: v.boolean(),
      summary: v.string(),
      summaryLock: v.boolean(),
      tags: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      tagsLock: v.boolean(),
      title: v.string(),
      titleLock: v.boolean(),
      titleSort: v.string(),
      titleSortLock: v.boolean(),
      totalBookCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalBookCountLock: v.boolean(),
    }),
  ),
  v.description(
    "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
  ),
)

export type SeriesMetadataUpdateDto = v.InferOutput<typeof SeriesMetadataUpdateDtoSchema>

export const SeriesSearchSchema = v.partial(
  v.object({ condition: SearchConditionSeriesSchema, fullTextSearch: v.string() }),
)

export type SeriesSearch = v.InferOutput<typeof SeriesSearchSchema>

export const SettingMultiSourceIntegerSchema = v.partial(
  v.object({
    configurationSource: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    databaseSource: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    effectiveValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type SettingMultiSourceInteger = v.InferOutput<typeof SettingMultiSourceIntegerSchema>

export const SettingMultiSourceStringSchema = v.partial(
  v.object({
    configurationSource: v.string(),
    databaseSource: v.string(),
    effectiveValue: v.string(),
  }),
)

export type SettingMultiSourceString = v.InferOutput<typeof SettingMultiSourceStringSchema>

export const SettingsDtoSchema = v.partial(
  v.object({
    deleteEmptyCollections: v.boolean(),
    deleteEmptyReadLists: v.boolean(),
    kepubifyPath: SettingMultiSourceStringSchema,
    koboPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    koboProxy: v.boolean(),
    maxUploadFileSizeBytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    nextUiAsDefault: v.boolean(),
    rememberMeDurationDays: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    serverContextPath: SettingMultiSourceStringSchema,
    serverPort: SettingMultiSourceIntegerSchema,
    taskPoolSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    thumbnailSize: v.picklist(['DEFAULT', 'MEDIUM', 'LARGE', 'XLARGE']),
  }),
)

export type SettingsDto = v.InferOutput<typeof SettingsDtoSchema>

export const SettingsUpdateDtoSchema = v.pipe(
  v.partial(
    v.object({
      deleteEmptyCollections: v.boolean(),
      deleteEmptyReadLists: v.boolean(),
      kepubifyPath: v.pipe(
        v.string(),
        v.description('Will be removed in a future version'),
        v.metadata({ deprecated: true }),
      ),
      koboPort: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.maxValue(65535),
      ),
      koboProxy: v.boolean(),
      nextUiAsDefault: v.boolean(),
      rememberMeDurationDays: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      renewRememberMeKey: v.boolean(),
      serverContextPath: v.pipe(v.string(), v.regex(/^\/[\w-\/]*[a-zA-Z0-9]$/)),
      serverPort: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.maxValue(65535),
      ),
      taskPoolSize: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      thumbnailSize: v.picklist(['DEFAULT', 'MEDIUM', 'LARGE', 'XLARGE']),
    }),
  ),
  v.description("Fields to update. You can omit fields you don't want to update."),
)

export type SettingsUpdateDto = v.InferOutput<typeof SettingsUpdateDtoSchema>

export const SharedLibrariesUpdateDtoSchema = v.object({
  all: v.boolean(),
  libraryIds: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type SharedLibrariesUpdateDto = v.InferOutput<typeof SharedLibrariesUpdateDtoSchema>

export const StreamingResponseBodySchema = v.any()

export type StreamingResponseBody = v.InferOutput<typeof StreamingResponseBodySchema>

export const TachiyomiReadProgressDtoSchema = v.object({
  booksCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  booksInProgressCount: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  booksReadCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  booksUnreadCount: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  lastReadContinuousIndex: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
})

export type TachiyomiReadProgressDto = v.InferOutput<typeof TachiyomiReadProgressDtoSchema>

export const TachiyomiReadProgressUpdateDtoSchema = v.object({
  lastBookRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type TachiyomiReadProgressUpdateDto = v.InferOutput<
  typeof TachiyomiReadProgressUpdateDtoSchema
>

export const TachiyomiReadProgressUpdateV2DtoSchema = v.object({
  lastBookNumberSortRead: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
})

export type TachiyomiReadProgressUpdateV2Dto = v.InferOutput<
  typeof TachiyomiReadProgressUpdateV2DtoSchema
>

export const TachiyomiReadProgressV2DtoSchema = v.object({
  booksCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  booksInProgressCount: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  booksReadCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  booksUnreadCount: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  lastReadContinuousNumberSort: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
  maxNumberSort: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
})

export type TachiyomiReadProgressV2Dto = v.InferOutput<typeof TachiyomiReadProgressV2DtoSchema>

export const ThumbnailBookDtoSchema = v.object({
  bookId: v.string(),
  fileSize: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  id: v.string(),
  mediaType: v.string(),
  selected: v.boolean(),
  type: v.string(),
  width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ThumbnailBookDto = v.InferOutput<typeof ThumbnailBookDtoSchema>

export const ThumbnailReadListDtoSchema = v.object({
  fileSize: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  id: v.string(),
  mediaType: v.string(),
  readListId: v.string(),
  selected: v.boolean(),
  type: v.string(),
  width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ThumbnailReadListDto = v.InferOutput<typeof ThumbnailReadListDtoSchema>

export const ThumbnailSeriesCollectionDtoSchema = v.object({
  collectionId: v.string(),
  fileSize: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  id: v.string(),
  mediaType: v.string(),
  selected: v.boolean(),
  type: v.string(),
  width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ThumbnailSeriesCollectionDto = v.InferOutput<typeof ThumbnailSeriesCollectionDtoSchema>

export const ThumbnailSeriesDtoSchema = v.object({
  fileSize: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  id: v.string(),
  mediaType: v.string(),
  selected: v.boolean(),
  seriesId: v.string(),
  type: v.string(),
  width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ThumbnailSeriesDto = v.InferOutput<typeof ThumbnailSeriesDtoSchema>

export const TransientBookDtoSchema = v.object({
  comment: v.string(),
  fileLastModified: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  files: v.array(v.string()),
  id: v.string(),
  mediaType: v.string(),
  name: v.string(),
  number: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  pages: v.array(PageDtoSchema),
  seriesId: v.optional(v.string()),
  size: v.string(),
  sizeBytes: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  status: v.string(),
  url: v.string(),
})

export type TransientBookDto = v.InferOutput<typeof TransientBookDtoSchema>

export const UserCreationDtoSchema = v.object({
  ageRestriction: v.optional(AgeRestrictionUpdateDtoSchema),
  email: v.string(),
  labelsAllow: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  labelsExclude: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  password: v.pipe(v.string(), v.minCodePoints(1)),
  roles: v.array(v.string()),
  sharedLibraries: v.optional(SharedLibrariesUpdateDtoSchema),
})

export type UserCreationDto = v.InferOutput<typeof UserCreationDtoSchema>

export const UserDtoSchema = v.object({
  ageRestriction: v.optional(AgeRestrictionDtoSchema),
  email: v.string(),
  id: v.string(),
  labelsAllow: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  labelsExclude: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  roles: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  sharedAllLibraries: v.boolean(),
  sharedLibrariesIds: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type UserDto = v.InferOutput<typeof UserDtoSchema>

export const UserUpdateDtoSchema = v.partial(
  v.object({
    ageRestriction: AgeRestrictionUpdateDtoSchema,
    labelsAllow: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    labelsExclude: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    roles: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    sharedLibraries: SharedLibrariesUpdateDtoSchema,
  }),
)

export type UserUpdateDto = v.InferOutput<typeof UserUpdateDtoSchema>

export const ViolationSchema = v.partial(v.object({ fieldName: v.string(), message: v.string() }))

export type Violation = v.InferOutput<typeof ViolationSchema>

export const ValidationErrorResponseSchema = v.object({ violations: v.array(ViolationSchema) })

export type ValidationErrorResponse = v.InferOutput<typeof ValidationErrorResponseSchema>

export const WPLinkDtoSchema = v.object({
  height: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  href: v.optional(v.string()),
  properties: v.record(v.string(), v.record(v.string(), v.any())),
  rel: v.optional(v.string()),
  templated: v.optional(v.boolean()),
  title: v.optional(v.string()),
  type: v.optional(v.string()),
  width: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type WPLinkDto = v.InferOutput<typeof WPLinkDtoSchema>

export const WPContributorDtoSchema = v.object({
  links: v.array(WPLinkDtoSchema),
  name: v.string(),
  position: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
})

export type WPContributorDto = v.InferOutput<typeof WPContributorDtoSchema>

export const WPBelongsToDtoSchema = v.object({
  collection: v.array(WPContributorDtoSchema),
  series: v.array(WPContributorDtoSchema),
})

export type WPBelongsToDto = v.InferOutput<typeof WPBelongsToDtoSchema>

export const WPMetadataDtoSchema = v.object({
  artist: v.array(v.string()),
  author: v.array(v.string()),
  belongsTo: v.optional(WPBelongsToDtoSchema),
  colorist: v.array(v.string()),
  conformsTo: v.optional(v.string()),
  contributor: v.array(v.string()),
  description: v.optional(v.string()),
  editor: v.array(v.string()),
  identifier: v.optional(v.string()),
  illustrator: v.array(v.string()),
  inker: v.array(v.string()),
  language: v.optional(v.string()),
  letterer: v.array(v.string()),
  modified: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  numberOfPages: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  penciler: v.array(v.string()),
  published: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  publisher: v.array(v.string()),
  readingProgression: v.optional(v.picklist(['rtl', 'ltr', 'ttb', 'btt', 'auto'])),
  rendition: v.record(v.string(), v.any()),
  sortAs: v.optional(v.string()),
  subject: v.array(v.string()),
  subtitle: v.optional(v.string()),
  title: v.string(),
  translator: v.array(v.string()),
  type: v.optional(v.string()),
})

export type WPMetadataDto = v.InferOutput<typeof WPMetadataDtoSchema>

export const WPPublicationDtoSchema = v.object({
  context: v.optional(v.string()),
  images: v.array(WPLinkDtoSchema),
  landmarks: v.array(WPLinkDtoSchema),
  links: v.array(WPLinkDtoSchema),
  metadata: WPMetadataDtoSchema,
  pageList: v.array(WPLinkDtoSchema),
  readingOrder: v.array(WPLinkDtoSchema),
  resources: v.array(WPLinkDtoSchema),
  toc: v.array(WPLinkDtoSchema),
})

export type WPPublicationDto = v.InferOutput<typeof WPPublicationDtoSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getActuatorInfoHandler = defineHandler({ response: v.any() })

export const getApiLogoutHandler = defineHandler({})

export const postApiLogoutHandler = defineHandler({})

export const getApiV1AgeRatingsHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const getApiV1AnnouncementsHandler = defineHandler({ response: JsonFeedDtoSchema })

export const putApiV1AnnouncementsHandler = defineHandler({
  json: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const getApiV1AuthorsHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string(), ''),
    library_id: v.optional(v.string()),
    collection_id: v.optional(v.string()),
    series_id: v.optional(v.string()),
  }),
  response: v.array(AuthorDtoSchema),
})

export const getApiV1AuthorsNamesHandler = defineHandler({
  query: v.object({ search: v.optional(v.string(), '') }),
  response: v.array(v.string()),
})

export const getApiV1AuthorsRolesHandler = defineHandler({ response: v.array(v.string()) })

export const getApiV1BooksHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      media_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
      ),
      read_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
      ),
      released_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      tag: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PageBookDtoSchema,
})

export const getApiV1BooksDuplicatesHandler = defineHandler({
  query: v.partial(
    v.object({
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PageBookDtoSchema,
})

export const postApiV1BooksImportHandler = defineHandler({ json: BookImportBatchDtoSchema })

export const getApiV1BooksLatestHandler = defineHandler({
  query: v.partial(
    v.object({
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageBookDtoSchema,
})

export const postApiV1BooksListHandler = defineHandler({
  query: v.partial(
    v.object({
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: BookSearchSchema,
  response: PageBookDtoSchema,
})

export const patchApiV1BooksMetadataHandler = defineHandler({
  json: v.pipe(
    v.record(v.string(), BookMetadataUpdateDtoSchema),
    v.description(
      "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
    ),
  ),
})

export const getApiV1BooksOndeckHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageBookDtoSchema,
})

export const putApiV1BooksThumbnailsHandler = defineHandler({
  query: v.partial(
    v.object({
      for_bigger_result_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getApiV1BooksBookIdHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: BookDtoSchema,
})

export const postApiV1BooksBookIdAnalyzeHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
})

export const getApiV1BooksBookIdFileHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: StreamingResponseBodySchema,
})

export const deleteApiV1BooksBookIdFileHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
})

export const getApiV1BooksBookIdFileHandler2 = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: StreamingResponseBodySchema,
})

export const getApiV1BooksBookIdManifestHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: WPPublicationDtoSchema,
})

export const getApiV1BooksBookIdManifestDivinaHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: WPPublicationDtoSchema,
})

export const getApiV1BooksBookIdManifestEpubHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: WPPublicationDtoSchema,
})

export const getApiV1BooksBookIdManifestPdfHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: WPPublicationDtoSchema,
})

export const patchApiV1BooksBookIdMetadataHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  json: BookMetadataUpdateDtoSchema,
})

export const postApiV1BooksBookIdMetadataRefreshHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
})

export const getApiV1BooksBookIdNextHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: BookDtoSchema,
})

export const getApiV1BooksBookIdPagesHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: v.array(PageDtoSchema),
})

export const getApiV1BooksBookIdPagesPageNumberHandler = defineHandler({
  param: v.object({
    bookId: v.string(),
    pageNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    convert: v.optional(v.picklist(['jpeg', 'png'])),
    zero_based: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    contentNegotiation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  header: v.partial(
    v.object({
      accept: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              charset: v.string(),
              concrete: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              parameters: v.record(v.string(), v.string()),
              qualityValue: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              subtype: v.string(),
              subtypeSuffix: v.string(),
              type: v.string(),
              wildcardSubtype: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              wildcardType: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getApiV1BooksBookIdPagesPageNumberRawHandler = defineHandler({
  param: v.object({
    bookId: v.string(),
    pageNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.string(),
})

export const getApiV1BooksBookIdPagesPageNumberThumbnailHandler = defineHandler({
  param: v.object({
    bookId: v.string(),
    pageNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1BooksBookIdPositionsHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: R2PositionsSchema,
})

export const getApiV1BooksBookIdPreviousHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: BookDtoSchema,
})

export const getApiV1BooksBookIdProgressionHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: R2ProgressionSchema,
})

export const putApiV1BooksBookIdProgressionHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  json: R2ProgressionSchema,
})

export const deleteApiV1BooksBookIdReadProgressHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
})

export const patchApiV1BooksBookIdReadProgressHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  json: ReadProgressUpdateDtoSchema,
})

export const getApiV1BooksBookIdReadlistsHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: v.array(ReadListDtoSchema),
})

export const getApiV1BooksBookIdResourceResourceHandler = defineHandler({
  param: v.object({ bookId: v.string(), resource: v.string() }),
  response: v.string(),
})

export const getApiV1BooksBookIdThumbnailHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
})

export const getApiV1BooksBookIdThumbnailsHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  response: v.array(ThumbnailBookDtoSchema),
})

export const postApiV1BooksBookIdThumbnailsHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  query: v.partial(
    v.object({
      selected: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  form: v.object({ file: v.file() }),
  response: ThumbnailBookDtoSchema,
})

export const getApiV1BooksBookIdThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({ bookId: v.string(), thumbnailId: v.string() }),
})

export const deleteApiV1BooksBookIdThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({ bookId: v.string(), thumbnailId: v.string() }),
})

export const putApiV1BooksBookIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: v.object({ bookId: v.string(), thumbnailId: v.string() }),
})

export const getApiV1ClaimHandler = defineHandler({ response: ClaimStatusSchema })

export const postApiV1ClaimHandler = defineHandler({
  header: v.object({
    'x-komga-email': v.string(),
    'x-komga-password': v.pipe(v.string(), v.minCodePoints(1)),
  }),
  response: UserDtoSchema,
})

export const deleteApiV1ClientSettingsGlobalHandler = defineHandler({
  json: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const patchApiV1ClientSettingsGlobalHandler = defineHandler({
  json: v.record(v.string(), ClientSettingGlobalUpdateDtoSchema),
})

export const getApiV1ClientSettingsGlobalListHandler = defineHandler({
  response: v.record(v.string(), ClientSettingDtoSchema),
})

export const deleteApiV1ClientSettingsUserHandler = defineHandler({
  json: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const patchApiV1ClientSettingsUserHandler = defineHandler({
  json: v.record(v.string(), ClientSettingUserUpdateDtoSchema),
})

export const getApiV1ClientSettingsUserListHandler = defineHandler({
  response: v.record(v.string(), ClientSettingDtoSchema),
})

export const getApiV1CollectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PageCollectionDtoSchema,
})

export const postApiV1CollectionsHandler = defineHandler({
  json: CollectionCreationDtoSchema,
  response: CollectionDtoSchema,
})

export const getApiV1CollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CollectionDtoSchema,
})

export const deleteApiV1CollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchApiV1CollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CollectionUpdateDtoSchema,
})

export const getApiV1CollectionsIdSeriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
      ),
      read_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
      ),
      publisher: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      language: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      genre: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      tag: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      age_rating: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      release_year: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      complete: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      author: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PageSeriesDtoSchema,
})

export const getApiV1CollectionsIdThumbnailHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getApiV1CollectionsIdThumbnailsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(ThumbnailSeriesCollectionDtoSchema),
})

export const postApiV1CollectionsIdThumbnailsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      selected: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  form: v.object({ file: v.file() }),
  response: ThumbnailSeriesCollectionDtoSchema,
})

export const getApiV1CollectionsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({ id: v.string(), thumbnailId: v.string() }),
})

export const deleteApiV1CollectionsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({ id: v.string(), thumbnailId: v.string() }),
})

export const putApiV1CollectionsIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: v.object({ id: v.string(), thumbnailId: v.string() }),
})

export const postApiV1FilesystemHandler = defineHandler({
  json: DirectoryRequestDtoSchema,
  response: DirectoryListingDtoSchema,
})

export const getApiV1FontsFamiliesHandler = defineHandler({
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const getApiV1FontsResourceFontFamilyCssHandler = defineHandler({
  param: v.object({ fontFamily: v.string() }),
  response: v.file(),
})

export const getApiV1FontsResourceFontFamilyFontFileHandler = defineHandler({
  param: v.object({ fontFamily: v.string(), fontFile: v.string() }),
  response: v.file(),
})

export const getApiV1GenresHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const getApiV1HistoryHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PageHistoricalEventDtoSchema,
})

export const getApiV1LanguagesHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const getApiV1LibrariesHandler = defineHandler({ response: v.array(LibraryDtoSchema) })

export const postApiV1LibrariesHandler = defineHandler({
  json: LibraryCreationDtoSchema,
  response: LibraryDtoSchema,
})

export const getApiV1LibrariesLibraryIdHandler = defineHandler({
  param: v.object({ libraryId: v.string() }),
  response: LibraryDtoSchema,
})

export const putApiV1LibrariesLibraryIdHandler = defineHandler({
  param: v.object({ libraryId: v.string() }),
  json: LibraryUpdateDtoSchema,
})

export const deleteApiV1LibrariesLibraryIdHandler = defineHandler({
  param: v.object({ libraryId: v.string() }),
})

export const patchApiV1LibrariesLibraryIdHandler = defineHandler({
  param: v.object({ libraryId: v.string() }),
  json: LibraryUpdateDtoSchema,
})

export const postApiV1LibrariesLibraryIdAnalyzeHandler = defineHandler({
  param: v.object({ libraryId: v.string() }),
})

export const postApiV1LibrariesLibraryIdEmptyTrashHandler = defineHandler({
  param: v.object({ libraryId: v.string() }),
})

export const postApiV1LibrariesLibraryIdMetadataRefreshHandler = defineHandler({
  param: v.object({ libraryId: v.string() }),
})

export const postApiV1LibrariesLibraryIdScanHandler = defineHandler({
  param: v.object({ libraryId: v.string() }),
  query: v.partial(
    v.object({
      deep: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getApiV1LoginSetCookieHandler = defineHandler({})

export const getApiV1Oauth2ProvidersHandler = defineHandler({
  response: v.array(OAuth2ClientDtoSchema),
})

export const getApiV1PageHashesHandler = defineHandler({
  query: v.partial(
    v.object({
      action: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PagePageHashKnownDtoSchema,
})

export const putApiV1PageHashesHandler = defineHandler({ json: PageHashCreationDtoSchema })

export const getApiV1PageHashesUnknownHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PagePageHashUnknownDtoSchema,
})

export const getApiV1PageHashesUnknownPageHashThumbnailHandler = defineHandler({
  param: v.object({ pageHash: v.string() }),
  query: v.partial(
    v.object({
      resize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getApiV1PageHashesPageHashHandler = defineHandler({
  param: v.object({ pageHash: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PagePageHashMatchDtoSchema,
})

export const postApiV1PageHashesPageHashDeleteAllHandler = defineHandler({
  param: v.object({ pageHash: v.string() }),
})

export const postApiV1PageHashesPageHashDeleteMatchHandler = defineHandler({
  param: v.object({ pageHash: v.string() }),
  json: PageHashMatchDtoSchema,
})

export const getApiV1PageHashesPageHashThumbnailHandler = defineHandler({
  param: v.object({ pageHash: v.string() }),
})

export const getApiV1PublishersHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const getApiV1ReadlistsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PageReadListDtoSchema,
})

export const postApiV1ReadlistsHandler = defineHandler({
  json: ReadListCreationDtoSchema,
  response: ReadListDtoSchema,
})

export const postApiV1ReadlistsMatchComicrackHandler = defineHandler({
  form: v.object({ file: v.file() }),
  response: ReadListRequestMatchDtoSchema,
})

export const getApiV1ReadlistsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ReadListDtoSchema,
})

export const deleteApiV1ReadlistsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchApiV1ReadlistsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ReadListUpdateDtoSchema,
})

export const getApiV1ReadlistsIdBooksHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      read_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
      ),
      tag: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      media_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      author: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PageBookDtoSchema,
})

export const getApiV1ReadlistsIdBooksBookIdNextHandler = defineHandler({
  param: v.object({ id: v.string(), bookId: v.string() }),
  response: BookDtoSchema,
})

export const getApiV1ReadlistsIdBooksBookIdPreviousHandler = defineHandler({
  param: v.object({ id: v.string(), bookId: v.string() }),
  response: BookDtoSchema,
})

export const getApiV1ReadlistsIdFileHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StreamingResponseBodySchema,
})

export const getApiV1ReadlistsIdReadProgressTachiyomiHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TachiyomiReadProgressDtoSchema,
})

export const putApiV1ReadlistsIdReadProgressTachiyomiHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: TachiyomiReadProgressUpdateDtoSchema,
})

export const getApiV1ReadlistsIdThumbnailHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getApiV1ReadlistsIdThumbnailsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(ThumbnailReadListDtoSchema),
})

export const postApiV1ReadlistsIdThumbnailsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      selected: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  form: v.object({ file: v.file() }),
  response: ThumbnailReadListDtoSchema,
})

export const getApiV1ReadlistsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({ id: v.string(), thumbnailId: v.string() }),
})

export const deleteApiV1ReadlistsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({ id: v.string(), thumbnailId: v.string() }),
})

export const putApiV1ReadlistsIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: v.object({ id: v.string(), thumbnailId: v.string() }),
})

export const getApiV1ReleasesHandler = defineHandler({ response: v.array(ReleaseDtoSchema) })

export const getApiV1SeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
      ),
      read_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
      ),
      publisher: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      language: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      genre: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      tag: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      age_rating: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      release_year: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sharing_label: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      complete: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      oneshot: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      search_regex: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      author: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PageSeriesDtoSchema,
})

export const getApiV1SeriesAlphabeticalGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
      ),
      read_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
      ),
      publisher: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      language: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      genre: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      tag: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      age_rating: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      release_year: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sharing_label: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      complete: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      oneshot: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      search_regex: v.string(),
      author: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(GroupCountDtoSchema),
})

export const getApiV1SeriesLatestHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      oneshot: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageSeriesDtoSchema,
})

export const postApiV1SeriesListHandler = defineHandler({
  query: v.partial(
    v.object({
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: SeriesSearchSchema,
  response: PageSeriesDtoSchema,
})

export const postApiV1SeriesListAlphabeticalGroupsHandler = defineHandler({
  json: SeriesSearchSchema,
  response: v.array(GroupCountDtoSchema),
})

export const getApiV1SeriesNewHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      oneshot: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageSeriesDtoSchema,
})

export const getApiV1SeriesReleaseDatesHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const getApiV1SeriesUpdatedHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      oneshot: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageSeriesDtoSchema,
})

export const getApiV1SeriesSeriesIdHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
  response: SeriesDtoSchema,
})

export const postApiV1SeriesSeriesIdAnalyzeHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
})

export const getApiV1SeriesSeriesIdBooksHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
  query: v.partial(
    v.object({
      media_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
      ),
      read_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
      ),
      tag: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      author: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PageBookDtoSchema,
})

export const getApiV1SeriesSeriesIdCollectionsHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
  response: v.array(CollectionDtoSchema),
})

export const getApiV1SeriesSeriesIdFileHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
  response: StreamingResponseBodySchema,
})

export const deleteApiV1SeriesSeriesIdFileHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
})

export const patchApiV1SeriesSeriesIdMetadataHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
  json: SeriesMetadataUpdateDtoSchema,
})

export const postApiV1SeriesSeriesIdMetadataRefreshHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
})

export const postApiV1SeriesSeriesIdReadProgressHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
})

export const deleteApiV1SeriesSeriesIdReadProgressHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
})

export const getApiV1SeriesSeriesIdThumbnailHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
})

export const getApiV1SeriesSeriesIdThumbnailsHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
  response: v.array(ThumbnailSeriesDtoSchema),
})

export const postApiV1SeriesSeriesIdThumbnailsHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
  query: v.partial(
    v.object({
      selected: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  form: v.object({ file: v.file() }),
  response: ThumbnailSeriesDtoSchema,
})

export const getApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({ seriesId: v.string(), thumbnailId: v.string() }),
})

export const deleteApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({ seriesId: v.string(), thumbnailId: v.string() }),
})

export const putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: v.object({ seriesId: v.string(), thumbnailId: v.string() }),
})

export const getApiV1SettingsHandler = defineHandler({ response: SettingsDtoSchema })

export const patchApiV1SettingsHandler = defineHandler({ json: SettingsUpdateDtoSchema })

export const getApiV1SharingLabelsHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const deleteApiV1SyncpointsMeHandler = defineHandler({
  query: v.partial(
    v.object({
      key_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getApiV1TagsHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const getApiV1TagsBookHandler = defineHandler({
  query: v.partial(
    v.object({
      series_id: v.string(),
      readlist_id: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const getApiV1TagsSeriesHandler = defineHandler({
  query: v.partial(v.object({ library_id: v.string(), collection_id: v.string() })),
  response: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export const deleteApiV1TasksHandler = defineHandler({
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiV1TransientBooksHandler = defineHandler({
  json: ScanRequestDtoSchema,
  response: v.array(TransientBookDtoSchema),
})

export const postApiV1TransientBooksIdAnalyzeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TransientBookDtoSchema,
})

export const getApiV1TransientBooksIdPagesPageNumberHandler = defineHandler({
  param: v.object({
    id: v.string(),
    pageNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.string(),
})

export const getApiV2AgeRatingsHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageIntegerSchema,
})

export const getApiV2AuthorsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      role: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      series_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      readlist_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageAuthorDtoSchema,
})

export const getApiV2AuthorsNamesHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      role: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      series_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      readlist_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageStringSchema,
})

export const getApiV2AuthorsRolesHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      series_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      readlist_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageStringSchema,
})

export const getApiV2GenresHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageStringSchema,
})

export const getApiV2LanguagesHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageStringSchema,
})

export const getApiV2PublishersHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageStringSchema,
})

export const getApiV2SeriesReleaseYearsHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageStringSchema,
})

export const getApiV2SeriesSeriesIdReadProgressTachiyomiHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
  response: TachiyomiReadProgressV2DtoSchema,
})

export const putApiV2SeriesSeriesIdReadProgressTachiyomiHandler = defineHandler({
  param: v.object({ seriesId: v.string() }),
  json: TachiyomiReadProgressUpdateV2DtoSchema,
})

export const getApiV2SharingLabelsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageStringSchema,
})

export const getApiV2TagsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      series_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      readlist_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      include: v.picklist(['SERIES', 'BOOK', 'BOTH']),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageStringSchema,
})

export const getApiV2UsersHandler = defineHandler({ response: v.array(UserDtoSchema) })

export const postApiV2UsersHandler = defineHandler({
  json: UserCreationDtoSchema,
  response: UserDtoSchema,
})

export const getApiV2UsersAuthenticationActivityHandler = defineHandler({
  query: v.object({
    unpaged: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: PageAuthenticationActivityDtoSchema,
})

export const getApiV2UsersMeHandler = defineHandler({
  query: v.partial(
    v.object({
      'remember-me': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: UserDtoSchema,
})

export const getApiV2UsersMeApiKeysHandler = defineHandler({ response: v.array(ApiKeyDtoSchema) })

export const postApiV2UsersMeApiKeysHandler = defineHandler({
  json: ApiKeyRequestDtoSchema,
  response: ApiKeyDtoSchema,
})

export const deleteApiV2UsersMeApiKeysKeyIdHandler = defineHandler({
  param: v.object({ keyId: v.string() }),
})

export const getApiV2UsersMeAuthenticationActivityHandler = defineHandler({
  query: v.object({
    unpaged: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: PageAuthenticationActivityDtoSchema,
})

export const patchApiV2UsersMePasswordHandler = defineHandler({ json: PasswordUpdateDtoSchema })

export const deleteApiV2UsersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchApiV2UsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UserUpdateDtoSchema,
})

export const getApiV2UsersIdAuthenticationActivityLatestHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ apikey_id: v.string() })),
  response: AuthenticationActivityDtoSchema,
})

export const patchApiV2UsersIdPasswordHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: PasswordUpdateDtoSchema,
})

export const getApiV3NotableEntitiesHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      kind: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      series_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      readlist_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageResponseNotableEntityDtoSchema,
})

export const getApiV3NotableEntitiesKindsHandler = defineHandler({
  query: v.partial(
    v.object({
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      series_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      readlist_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageResponseStringSchema,
})

export const getApiV3NotableEntitiesNamesHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      kind: v.string(),
      library_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      collection_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      series_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      readlist_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      unpaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PageResponseStringSchema,
})
