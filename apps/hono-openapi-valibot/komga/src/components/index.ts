import * as v from 'valibot'

export const AgeRestrictionDtoSchema = v.pipe(
  v.object({
    age: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    restriction: v.picklist(['ALLOW_ONLY', 'EXCLUDE']),
  }),
  v.metadata({ ref: 'AgeRestrictionDto' }),
)

export type AgeRestrictionDto = v.InferOutput<typeof AgeRestrictionDtoSchema>

export const AgeRestrictionUpdateDtoSchema = v.pipe(
  v.object({
    age: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    restriction: v.picklist(['ALLOW_ONLY', 'EXCLUDE', 'NONE']),
  }),
  v.metadata({ ref: 'AgeRestrictionUpdateDto' }),
)

export type AgeRestrictionUpdateDto = v.InferOutput<typeof AgeRestrictionUpdateDtoSchema>

export const AlternateTitleDtoSchema = v.pipe(
  v.object({ label: v.string(), title: v.string() }),
  v.metadata({ ref: 'AlternateTitleDto' }),
)

export type AlternateTitleDto = v.InferOutput<typeof AlternateTitleDtoSchema>

export const AlternateTitleUpdateDtoSchema = v.pipe(
  v.object({
    label: v.pipe(v.string(), v.minCodePoints(1)),
    title: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.metadata({ ref: 'AlternateTitleUpdateDto' }),
)

export type AlternateTitleUpdateDto = v.InferOutput<typeof AlternateTitleUpdateDtoSchema>

export const ApiKeyDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ApiKeyDto' }),
)

export type ApiKeyDto = v.InferOutput<typeof ApiKeyDtoSchema>

export const ApiKeyRequestDtoSchema = v.pipe(
  v.object({ comment: v.pipe(v.string(), v.minCodePoints(1)) }),
  v.metadata({ ref: 'ApiKeyRequestDto' }),
)

export type ApiKeyRequestDto = v.InferOutput<typeof ApiKeyRequestDtoSchema>

export const AuthenticationActivityDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AuthenticationActivityDto' }),
)

export type AuthenticationActivityDto = v.InferOutput<typeof AuthenticationActivityDtoSchema>

export const AuthorDtoSchema = v.pipe(
  v.object({ name: v.string(), role: v.string() }),
  v.metadata({ ref: 'AuthorDto' }),
)

export type AuthorDto = v.InferOutput<typeof AuthorDtoSchema>

export const AuthorUpdateDtoSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1)),
    role: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.metadata({ ref: 'AuthorUpdateDto' }),
)

export type AuthorUpdateDto = v.InferOutput<typeof AuthorUpdateDtoSchema>

export const MediaDtoSchema = v.pipe(
  v.object({
    comment: v.string(),
    epubDivinaCompatible: v.boolean(),
    epubIsKepub: v.boolean(),
    mediaProfile: v.string(),
    mediaType: v.string(),
    pagesCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    status: v.string(),
  }),
  v.metadata({ ref: 'MediaDto' }),
)

export type MediaDto = v.InferOutput<typeof MediaDtoSchema>

export const WebLinkDtoSchema = v.pipe(
  v.object({ label: v.string(), url: v.string() }),
  v.metadata({ ref: 'WebLinkDto' }),
)

export type WebLinkDto = v.InferOutput<typeof WebLinkDtoSchema>

export const NotableEntityDtoSchema = v.pipe(
  v.object({ kind: v.string(), name: v.string() }),
  v.metadata({ ref: 'NotableEntityDto' }),
)

export type NotableEntityDto = v.InferOutput<typeof NotableEntityDtoSchema>

export const BookMetadataDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BookMetadataDto' }),
)

export type BookMetadataDto = v.InferOutput<typeof BookMetadataDtoSchema>

export const ReadProgressDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ReadProgressDto' }),
)

export type ReadProgressDto = v.InferOutput<typeof ReadProgressDtoSchema>

export const BookDtoSchema = v.pipe(
  v.object({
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
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    url: v.string(),
  }),
  v.metadata({ ref: 'BookDto' }),
)

export type BookDto = v.InferOutput<typeof BookDtoSchema>

export const BookImportDtoSchema = v.pipe(
  v.object({
    destinationName: v.optional(v.string()),
    seriesId: v.string(),
    sourceFile: v.string(),
    upgradeBookId: v.optional(v.string()),
  }),
  v.metadata({ ref: 'BookImportDto' }),
)

export type BookImportDto = v.InferOutput<typeof BookImportDtoSchema>

export const BookImportBatchDtoSchema = v.pipe(
  v.object({
    books: v.array(BookImportDtoSchema),
    copyMode: v.picklist(['MOVE', 'COPY', 'HARDLINK']),
  }),
  v.metadata({ ref: 'BookImportBatchDto' }),
)

export type BookImportBatchDto = v.InferOutput<typeof BookImportBatchDtoSchema>

export const BookMetadataAggregationDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BookMetadataAggregationDto' }),
)

export type BookMetadataAggregationDto = v.InferOutput<typeof BookMetadataAggregationDtoSchema>

export const WebLinkUpdateDtoSchema = v.pipe(
  v.object({ label: v.pipe(v.string(), v.minCodePoints(1)), url: v.optional(v.string()) }),
  v.metadata({ ref: 'WebLinkUpdateDto' }),
)

export type WebLinkUpdateDto = v.InferOutput<typeof WebLinkUpdateDtoSchema>

export const NotableEntityUpdateDtoSchema = v.pipe(
  v.object({
    kind: v.pipe(v.string(), v.minCodePoints(1)),
    name: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.metadata({ ref: 'NotableEntityUpdateDto' }),
)

export type NotableEntityUpdateDto = v.InferOutput<typeof NotableEntityUpdateDtoSchema>

export const BookMetadataUpdateDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BookMetadataUpdateDto' }),
)

export type BookMetadataUpdateDto = v.InferOutput<typeof BookMetadataUpdateDtoSchema>

export const SearchOperatorIsSchema = v.pipe(
  v.object({ value: v.any() }),
  v.metadata({ ref: 'SearchOperatorIs' }),
)

export type SearchOperatorIs = v.InferOutput<typeof SearchOperatorIsSchema>

export const SearchOperatorIsNotSchema = v.pipe(
  v.object({ value: v.any() }),
  v.metadata({ ref: 'SearchOperatorIsNot' }),
)

export type SearchOperatorIsNot = v.InferOutput<typeof SearchOperatorIsNotSchema>

export const SearchOperatorEqualityStringSchema = v.pipe(
  v.union([
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
  ]),
  v.metadata({ ref: 'SearchOperatorEqualityString' }),
)

export type SearchOperatorEqualityString = v.InferOutput<typeof SearchOperatorEqualityStringSchema>

export const SearchConditionLibraryIdSchema = v.pipe(
  v.object({ libraryId: SearchOperatorEqualityStringSchema }),
  v.metadata({ ref: 'SearchConditionLibraryId' }),
)

export type SearchConditionLibraryId = v.InferOutput<typeof SearchConditionLibraryIdSchema>

export const SearchConditionReadListIdSchema = v.pipe(
  v.object({ readListId: SearchOperatorEqualityStringSchema }),
  v.metadata({ ref: 'SearchConditionReadListId' }),
)

export type SearchConditionReadListId = v.InferOutput<typeof SearchConditionReadListIdSchema>

export const SearchConditionSeriesIdSchema = v.pipe(
  v.object({ seriesId: SearchOperatorEqualityStringSchema }),
  v.metadata({ ref: 'SearchConditionSeriesId' }),
)

export type SearchConditionSeriesId = v.InferOutput<typeof SearchConditionSeriesIdSchema>

type SearchOperatorBooleanType =
  | v.InferOutput<typeof SearchOperatorIsTrueSchema>
  | v.InferOutput<typeof SearchOperatorIsFalseSchema>

export const SearchOperatorBooleanSchema: v.GenericSchema<SearchOperatorBooleanType> = v.pipe(
  v.union([
    v.intersect([
      v.lazy(() => SearchOperatorIsTrueSchema),
      v.object({ operator: v.literal('isTrue') }),
    ]),
    v.intersect([
      v.lazy(() => SearchOperatorIsFalseSchema),
      v.object({ operator: v.literal('isFalse') }),
    ]),
  ]),
  v.metadata({ ref: 'SearchOperatorBoolean' }),
)

export type SearchOperatorBoolean = v.InferOutput<typeof SearchOperatorBooleanSchema>

type SearchOperatorIsTrueType = v.InferOutput<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsTrueSchema: v.GenericSchema<SearchOperatorIsTrueType> = v.pipe(
  v.lazy(() => SearchOperatorBooleanSchema),
  v.metadata({ ref: 'SearchOperatorIsTrue' }),
)

export type SearchOperatorIsTrue = v.InferOutput<typeof SearchOperatorIsTrueSchema>

type SearchOperatorIsFalseType = v.InferOutput<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsFalseSchema: v.GenericSchema<SearchOperatorIsFalseType> = v.pipe(
  v.lazy(() => SearchOperatorBooleanSchema),
  v.metadata({ ref: 'SearchOperatorIsFalse' }),
)

export type SearchOperatorIsFalse = v.InferOutput<typeof SearchOperatorIsFalseSchema>

export const SearchConditionDeletedSchema = v.pipe(
  v.object({ deleted: SearchOperatorBooleanSchema }),
  v.metadata({ ref: 'SearchConditionDeleted' }),
)

export type SearchConditionDeleted = v.InferOutput<typeof SearchConditionDeletedSchema>

export const SearchConditionOneShotSchema = v.pipe(
  v.object({ oneShot: SearchOperatorBooleanSchema }),
  v.metadata({ ref: 'SearchConditionOneShot' }),
)

export type SearchConditionOneShot = v.InferOutput<typeof SearchConditionOneShotSchema>

export const SearchOperatorBeginsWithSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ ref: 'SearchOperatorBeginsWith' }),
)

export type SearchOperatorBeginsWith = v.InferOutput<typeof SearchOperatorBeginsWithSchema>

export const SearchOperatorDoesNotBeginWithSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ ref: 'SearchOperatorDoesNotBeginWith' }),
)

export type SearchOperatorDoesNotBeginWith = v.InferOutput<
  typeof SearchOperatorDoesNotBeginWithSchema
>

export const SearchOperatorContainsSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ ref: 'SearchOperatorContains' }),
)

export type SearchOperatorContains = v.InferOutput<typeof SearchOperatorContainsSchema>

export const SearchOperatorDoesNotContainSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ ref: 'SearchOperatorDoesNotContain' }),
)

export type SearchOperatorDoesNotContain = v.InferOutput<typeof SearchOperatorDoesNotContainSchema>

export const SearchOperatorEndsWithSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ ref: 'SearchOperatorEndsWith' }),
)

export type SearchOperatorEndsWith = v.InferOutput<typeof SearchOperatorEndsWithSchema>

export const SearchOperatorDoesNotEndWithSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ ref: 'SearchOperatorDoesNotEndWith' }),
)

export type SearchOperatorDoesNotEndWith = v.InferOutput<typeof SearchOperatorDoesNotEndWithSchema>

export const SearchOperatorStringSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'SearchOperatorString' }),
)

export type SearchOperatorString = v.InferOutput<typeof SearchOperatorStringSchema>

export const SearchConditionTitleSchema = v.pipe(
  v.object({ title: SearchOperatorStringSchema }),
  v.metadata({ ref: 'SearchConditionTitle' }),
)

export type SearchConditionTitle = v.InferOutput<typeof SearchConditionTitleSchema>

export const SearchOperatorBeforeSchema = v.pipe(
  v.object({
    dateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'SearchOperatorBefore' }),
)

export type SearchOperatorBefore = v.InferOutput<typeof SearchOperatorBeforeSchema>

export const SearchOperatorAfterSchema = v.pipe(
  v.object({
    dateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'SearchOperatorAfter' }),
)

export type SearchOperatorAfter = v.InferOutput<typeof SearchOperatorAfterSchema>

export const SearchOperatorIsInTheLastSchema = v.pipe(
  v.object({ duration: v.string() }),
  v.metadata({ ref: 'SearchOperatorIsInTheLast' }),
)

export type SearchOperatorIsInTheLast = v.InferOutput<typeof SearchOperatorIsInTheLastSchema>

export const SearchOperatorIsNotInTheLastSchema = v.pipe(
  v.object({ duration: v.string() }),
  v.metadata({ ref: 'SearchOperatorIsNotInTheLast' }),
)

export type SearchOperatorIsNotInTheLast = v.InferOutput<typeof SearchOperatorIsNotInTheLastSchema>

type SearchOperatorDateType =
  | v.InferOutput<typeof SearchOperatorBeforeSchema>
  | v.InferOutput<typeof SearchOperatorAfterSchema>
  | v.InferOutput<typeof SearchOperatorIsInTheLastSchema>
  | v.InferOutput<typeof SearchOperatorIsNotInTheLastSchema>
  | v.InferOutput<typeof SearchOperatorIsNullSchema>
  | v.InferOutput<typeof SearchOperatorIsNotNullSchema>

export const SearchOperatorDateSchema: v.GenericSchema<SearchOperatorDateType> = v.pipe(
  v.union([
    v.intersect([SearchOperatorBeforeSchema, v.object({ operator: v.literal('before') })]),
    v.intersect([SearchOperatorAfterSchema, v.object({ operator: v.literal('after') })]),
    v.intersect([
      SearchOperatorIsInTheLastSchema,
      v.object({ operator: v.literal('isInTheLast') }),
    ]),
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
  ]),
  v.metadata({ ref: 'SearchOperatorDate' }),
)

export type SearchOperatorDate = v.InferOutput<typeof SearchOperatorDateSchema>

type SearchOperatorIsNullType = v.InferOutput<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNullSchema: v.GenericSchema<SearchOperatorIsNullType> = v.pipe(
  v.lazy(() => SearchOperatorDateSchema),
  v.metadata({ ref: 'SearchOperatorIsNull' }),
)

export type SearchOperatorIsNull = v.InferOutput<typeof SearchOperatorIsNullSchema>

type SearchOperatorIsNotNullType = v.InferOutput<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNotNullSchema: v.GenericSchema<SearchOperatorIsNotNullType> = v.pipe(
  v.lazy(() => SearchOperatorDateSchema),
  v.metadata({ ref: 'SearchOperatorIsNotNull' }),
)

export type SearchOperatorIsNotNull = v.InferOutput<typeof SearchOperatorIsNotNullSchema>

export const SearchConditionReleaseDateSchema = v.pipe(
  v.object({ releaseDate: SearchOperatorDateSchema }),
  v.metadata({ ref: 'SearchConditionReleaseDate' }),
)

export type SearchConditionReleaseDate = v.InferOutput<typeof SearchConditionReleaseDateSchema>

export const SearchOperatorGreaterThanSchema = v.pipe(
  v.object({ value: v.any() }),
  v.metadata({ ref: 'SearchOperatorGreaterThan' }),
)

export type SearchOperatorGreaterThan = v.InferOutput<typeof SearchOperatorGreaterThanSchema>

export const SearchOperatorLessThanSchema = v.pipe(
  v.object({ value: v.any() }),
  v.metadata({ ref: 'SearchOperatorLessThan' }),
)

export type SearchOperatorLessThan = v.InferOutput<typeof SearchOperatorLessThanSchema>

type SearchOperatorEqualityNullableStringType =
  | v.InferOutput<typeof SearchOperatorIsSchema>
  | v.InferOutput<typeof SearchOperatorIsNotSchema>
  | v.InferOutput<typeof SearchOperatorIsNullTSchema>
  | v.InferOutput<typeof SearchOperatorIsNotNullTSchema>

export const SearchOperatorEqualityNullableStringSchema: v.GenericSchema<SearchOperatorEqualityNullableStringType> =
  v.pipe(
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
    ]),
    v.metadata({ ref: 'SearchOperatorEqualityNullableString' }),
  )

export type SearchOperatorEqualityNullableString = v.InferOutput<
  typeof SearchOperatorEqualityNullableStringSchema
>

type SearchOperatorIsNullTType = v.InferOutput<typeof SearchOperatorNumericNullableIntegerSchema> &
  v.InferOutput<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNullTSchema: v.GenericSchema<SearchOperatorIsNullTType> = v.pipe(
  v.intersect([
    v.lazy(() => SearchOperatorNumericNullableIntegerSchema),
    v.lazy(() => SearchOperatorEqualityNullableStringSchema),
  ]),
  v.metadata({ ref: 'SearchOperatorIsNullT' }),
)

export type SearchOperatorIsNullT = v.InferOutput<typeof SearchOperatorIsNullTSchema>

type SearchOperatorNumericNullableIntegerType =
  | v.InferOutput<typeof SearchOperatorGreaterThanSchema>
  | v.InferOutput<typeof SearchOperatorLessThanSchema>
  | v.InferOutput<typeof SearchOperatorIsNullTSchema>
  | v.InferOutput<typeof SearchOperatorIsNotNullTSchema>
  | v.InferOutput<typeof SearchOperatorIsSchema>
  | v.InferOutput<typeof SearchOperatorIsNotSchema>

export const SearchOperatorNumericNullableIntegerSchema: v.GenericSchema<SearchOperatorNumericNullableIntegerType> =
  v.pipe(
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
    ]),
    v.metadata({ ref: 'SearchOperatorNumericNullableInteger' }),
  )

export type SearchOperatorNumericNullableInteger = v.InferOutput<
  typeof SearchOperatorNumericNullableIntegerSchema
>

type SearchOperatorIsNotNullTType = v.InferOutput<
  typeof SearchOperatorNumericNullableIntegerSchema
> &
  v.InferOutput<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNotNullTSchema: v.GenericSchema<SearchOperatorIsNotNullTType> = v.pipe(
  v.intersect([
    v.lazy(() => SearchOperatorNumericNullableIntegerSchema),
    v.lazy(() => SearchOperatorEqualityNullableStringSchema),
  ]),
  v.metadata({ ref: 'SearchOperatorIsNotNullT' }),
)

export type SearchOperatorIsNotNullT = v.InferOutput<typeof SearchOperatorIsNotNullTSchema>

export const SearchConditionTagSchema = v.pipe(
  v.object({ tag: SearchOperatorEqualityNullableStringSchema }),
  v.metadata({ ref: 'SearchConditionTag' }),
)

export type SearchConditionTag = v.InferOutput<typeof SearchConditionTagSchema>

export const SearchOperatorNumericTFloatSchema = v.pipe(
  v.union([
    v.intersect([
      SearchOperatorGreaterThanSchema,
      v.object({ operator: v.literal('greaterThan') }),
    ]),
    v.intersect([SearchOperatorLessThanSchema, v.object({ operator: v.literal('lessThan') })]),
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
  ]),
  v.metadata({ ref: 'SearchOperatorNumericTFloat' }),
)

export type SearchOperatorNumericTFloat = v.InferOutput<typeof SearchOperatorNumericTFloatSchema>

export const SearchConditionNumberSortSchema = v.pipe(
  v.object({ numberSort: SearchOperatorNumericTFloatSchema }),
  v.metadata({ ref: 'SearchConditionNumberSort' }),
)

export type SearchConditionNumberSort = v.InferOutput<typeof SearchConditionNumberSortSchema>

export const SearchOperatorEqualityReadStatusSchema = v.pipe(
  v.union([
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
  ]),
  v.metadata({ ref: 'SearchOperatorEqualityReadStatus' }),
)

export type SearchOperatorEqualityReadStatus = v.InferOutput<
  typeof SearchOperatorEqualityReadStatusSchema
>

export const SearchConditionReadStatusSchema = v.pipe(
  v.object({ readStatus: SearchOperatorEqualityReadStatusSchema }),
  v.metadata({ ref: 'SearchConditionReadStatus' }),
)

export type SearchConditionReadStatus = v.InferOutput<typeof SearchConditionReadStatusSchema>

export const SearchOperatorEqualityStatusSchema = v.pipe(
  v.union([
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
  ]),
  v.metadata({ ref: 'SearchOperatorEqualityStatus' }),
)

export type SearchOperatorEqualityStatus = v.InferOutput<typeof SearchOperatorEqualityStatusSchema>

export const SearchConditionMediaStatusSchema = v.pipe(
  v.object({ mediaStatus: SearchOperatorEqualityStatusSchema }),
  v.metadata({ ref: 'SearchConditionMediaStatus' }),
)

export type SearchConditionMediaStatus = v.InferOutput<typeof SearchConditionMediaStatusSchema>

export const SearchOperatorEqualityMediaProfileSchema = v.pipe(
  v.union([
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
  ]),
  v.metadata({ ref: 'SearchOperatorEqualityMediaProfile' }),
)

export type SearchOperatorEqualityMediaProfile = v.InferOutput<
  typeof SearchOperatorEqualityMediaProfileSchema
>

export const SearchConditionMediaProfileSchema = v.pipe(
  v.object({ mediaProfile: SearchOperatorEqualityMediaProfileSchema }),
  v.metadata({ ref: 'SearchConditionMediaProfile' }),
)

export type SearchConditionMediaProfile = v.InferOutput<typeof SearchConditionMediaProfileSchema>

export const SearchOperatorEqualityAuthorMatchSchema = v.pipe(
  v.union([
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
  ]),
  v.metadata({ ref: 'SearchOperatorEqualityAuthorMatch' }),
)

export type SearchOperatorEqualityAuthorMatch = v.InferOutput<
  typeof SearchOperatorEqualityAuthorMatchSchema
>

export const SearchConditionAuthorSchema = v.pipe(
  v.object({ author: SearchOperatorEqualityAuthorMatchSchema }),
  v.metadata({ ref: 'SearchConditionAuthor' }),
)

export type SearchConditionAuthor = v.InferOutput<typeof SearchConditionAuthorSchema>

export const SearchOperatorEqualityNotableEntityMatchSchema = v.pipe(
  v.union([
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
  ]),
  v.metadata({ ref: 'SearchOperatorEqualityNotableEntityMatch' }),
)

export type SearchOperatorEqualityNotableEntityMatch = v.InferOutput<
  typeof SearchOperatorEqualityNotableEntityMatchSchema
>

export const SearchConditionNotableEntitySchema = v.pipe(
  v.object({ notableEntity: SearchOperatorEqualityNotableEntityMatchSchema }),
  v.metadata({ ref: 'SearchConditionNotableEntity' }),
)

export type SearchConditionNotableEntity = v.InferOutput<typeof SearchConditionNotableEntitySchema>

export const SearchOperatorEqualityPosterMatchSchema = v.pipe(
  v.union([
    v.intersect([SearchOperatorIsSchema, v.object({ operator: v.literal('is') })]),
    v.intersect([SearchOperatorIsNotSchema, v.object({ operator: v.literal('isNot') })]),
  ]),
  v.metadata({ ref: 'SearchOperatorEqualityPosterMatch' }),
)

export type SearchOperatorEqualityPosterMatch = v.InferOutput<
  typeof SearchOperatorEqualityPosterMatchSchema
>

export const SearchConditionPosterSchema = v.pipe(
  v.object({ poster: SearchOperatorEqualityPosterMatchSchema }),
  v.metadata({ ref: 'SearchConditionPoster' }),
)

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

export const SearchConditionBookSchema: v.GenericSchema<SearchConditionBookType> = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'SearchConditionBook' }),
)

export type SearchConditionBook = v.InferOutput<typeof SearchConditionBookSchema>

type SearchConditionAnyOfBookType = { anyOf: v.InferOutput<typeof SearchConditionBookSchema>[] }

export const SearchConditionAnyOfBookSchema: v.GenericSchema<SearchConditionAnyOfBookType> = v.pipe(
  v.object({ anyOf: v.array(v.lazy(() => SearchConditionBookSchema)) }),
  v.metadata({ ref: 'SearchConditionAnyOfBook' }),
)

export type SearchConditionAnyOfBook = v.InferOutput<typeof SearchConditionAnyOfBookSchema>

type SearchConditionAllOfBookType = { allOf: v.InferOutput<typeof SearchConditionBookSchema>[] }

export const SearchConditionAllOfBookSchema: v.GenericSchema<SearchConditionAllOfBookType> = v.pipe(
  v.object({ allOf: v.array(v.lazy(() => SearchConditionBookSchema)) }),
  v.metadata({ ref: 'SearchConditionAllOfBook' }),
)

export type SearchConditionAllOfBook = v.InferOutput<typeof SearchConditionAllOfBookSchema>

export const BookSearchSchema = v.pipe(
  v.partial(v.object({ condition: SearchConditionBookSchema, fullTextSearch: v.string() })),
  v.metadata({ ref: 'BookSearch' }),
)

export type BookSearch = v.InferOutput<typeof BookSearchSchema>

export const ClaimStatusSchema = v.pipe(
  v.object({ isClaimed: v.boolean() }),
  v.metadata({ ref: 'ClaimStatus' }),
)

export type ClaimStatus = v.InferOutput<typeof ClaimStatusSchema>

export const ClientSettingDtoSchema = v.pipe(
  v.object({ allowUnauthorized: v.optional(v.boolean()), value: v.string() }),
  v.metadata({ ref: 'ClientSettingDto' }),
)

export type ClientSettingDto = v.InferOutput<typeof ClientSettingDtoSchema>

export const ClientSettingGlobalUpdateDtoSchema = v.pipe(
  v.object({ allowUnauthorized: v.boolean(), value: v.pipe(v.string(), v.minCodePoints(1)) }),
  v.metadata({ ref: 'ClientSettingGlobalUpdateDto' }),
)

export type ClientSettingGlobalUpdateDto = v.InferOutput<typeof ClientSettingGlobalUpdateDtoSchema>

export const ClientSettingUserUpdateDtoSchema = v.pipe(
  v.object({ value: v.pipe(v.string(), v.minCodePoints(1)) }),
  v.metadata({ ref: 'ClientSettingUserUpdateDto' }),
)

export type ClientSettingUserUpdateDto = v.InferOutput<typeof ClientSettingUserUpdateDtoSchema>

export const CollectionCreationDtoSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1)),
    ordered: v.boolean(),
    seriesIds: v.pipe(v.array(v.string()), v.minLength(1)),
  }),
  v.metadata({ ref: 'CollectionCreationDto' }),
)

export type CollectionCreationDto = v.InferOutput<typeof CollectionCreationDtoSchema>

export const CollectionDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CollectionDto' }),
)

export type CollectionDto = v.InferOutput<typeof CollectionDtoSchema>

export const CollectionUpdateDtoSchema = v.pipe(
  v.partial(v.object({ name: v.string(), ordered: v.boolean(), seriesIds: v.array(v.string()) })),
  v.metadata({ ref: 'CollectionUpdateDto' }),
)

export type CollectionUpdateDto = v.InferOutput<typeof CollectionUpdateDtoSchema>

export const PathDtoSchema = v.pipe(
  v.object({ name: v.string(), path: v.string(), type: v.string() }),
  v.metadata({ ref: 'PathDto' }),
)

export type PathDto = v.InferOutput<typeof PathDtoSchema>

export const DirectoryListingDtoSchema = v.pipe(
  v.object({
    directories: v.array(PathDtoSchema),
    files: v.array(PathDtoSchema),
    parent: v.optional(v.string()),
  }),
  v.metadata({ ref: 'DirectoryListingDto' }),
)

export type DirectoryListingDto = v.InferOutput<typeof DirectoryListingDtoSchema>

export const DirectoryRequestDtoSchema = v.pipe(
  v.object({ path: v.string(), showFiles: v.boolean() }),
  v.metadata({ ref: 'DirectoryRequestDto' }),
)

export type DirectoryRequestDto = v.InferOutput<typeof DirectoryRequestDtoSchema>

export const GroupCountDtoSchema = v.pipe(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    group: v.string(),
  }),
  v.metadata({ ref: 'GroupCountDto' }),
)

export type GroupCountDto = v.InferOutput<typeof GroupCountDtoSchema>

export const HistoricalEventDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HistoricalEventDto' }),
)

export type HistoricalEventDto = v.InferOutput<typeof HistoricalEventDtoSchema>

export const ItemAuthorDtoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description("Author's name"),
        v.metadata({ examples: ['gotson'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('URL of a site owned by the author'),
        v.metadata({ examples: ['https://github.com/gotson'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ItemAuthorDto' }),
)

export type ItemAuthorDto = v.InferOutput<typeof ItemAuthorDtoSchema>

export const KomgaExtensionDtoSchema = v.pipe(
  v.object({
    read: v.pipe(
      v.boolean(),
      v.description('Whether the current item has been marked read by the current user'),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({ ref: 'KomgaExtensionDto' }),
)

export type KomgaExtensionDto = v.InferOutput<typeof KomgaExtensionDtoSchema>

export const ItemDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ItemDto' }),
)

export type ItemDto = v.InferOutput<typeof ItemDtoSchema>

export const JsonFeedDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'JsonFeedDto' }),
)

export type JsonFeedDto = v.InferOutput<typeof JsonFeedDtoSchema>

export const LibraryCreationDtoSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'LibraryCreationDto' }),
)

export type LibraryCreationDto = v.InferOutput<typeof LibraryCreationDtoSchema>

export const LibraryDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'LibraryDto' }),
)

export type LibraryDto = v.InferOutput<typeof LibraryDtoSchema>

export const LibraryUpdateDtoSchema = v.pipe(
  v.pipe(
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
        scanInterval: v.picklist([
          'DISABLED',
          'HOURLY',
          'EVERY_6H',
          'EVERY_12H',
          'DAILY',
          'WEEKLY',
        ]),
        scanOnStartup: v.boolean(),
        scanPdf: v.boolean(),
        seriesCover: v.picklist(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
      }),
    ),
    v.description("Fields to update. You can omit fields you don't want to update."),
  ),
  v.metadata({ ref: 'LibraryUpdateDto' }),
)

export type LibraryUpdateDto = v.InferOutput<typeof LibraryUpdateDtoSchema>

export const LocationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const MediaTypeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MediaType' }),
)

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const OAuth2ClientDtoSchema = v.pipe(
  v.object({ name: v.string(), registrationId: v.string() }),
  v.metadata({ ref: 'OAuth2ClientDto' }),
)

export type OAuth2ClientDto = v.InferOutput<typeof OAuth2ClientDtoSchema>

export const SortObjectSchema = v.pipe(
  v.partial(v.object({ empty: v.boolean(), sorted: v.boolean(), unsorted: v.boolean() })),
  v.metadata({ ref: 'SortObject' }),
)

export type SortObject = v.InferOutput<typeof SortObjectSchema>

export const PageableObjectSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageableObject' }),
)

export type PageableObject = v.InferOutput<typeof PageableObjectSchema>

export const PageAuthenticationActivityDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageAuthenticationActivityDto' }),
)

export type PageAuthenticationActivityDto = v.InferOutput<
  typeof PageAuthenticationActivityDtoSchema
>

export const PageAuthorDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageAuthorDto' }),
)

export type PageAuthorDto = v.InferOutput<typeof PageAuthorDtoSchema>

export const PageBookDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageBookDto' }),
)

export type PageBookDto = v.InferOutput<typeof PageBookDtoSchema>

export const PageCollectionDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageCollectionDto' }),
)

export type PageCollectionDto = v.InferOutput<typeof PageCollectionDtoSchema>

export const PageDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PageDto' }),
)

export type PageDto = v.InferOutput<typeof PageDtoSchema>

export const PageHashCreationDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PageHashCreationDto' }),
)

export type PageHashCreationDto = v.InferOutput<typeof PageHashCreationDtoSchema>

export const PageHashKnownDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PageHashKnownDto' }),
)

export type PageHashKnownDto = v.InferOutput<typeof PageHashKnownDtoSchema>

export const PageHashMatchDtoSchema = v.pipe(
  v.object({
    bookId: v.string(),
    fileName: v.string(),
    fileSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mediaType: v.string(),
    pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.string(),
  }),
  v.metadata({ ref: 'PageHashMatchDto' }),
)

export type PageHashMatchDto = v.InferOutput<typeof PageHashMatchDtoSchema>

export const PageHashUnknownDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PageHashUnknownDto' }),
)

export type PageHashUnknownDto = v.InferOutput<typeof PageHashUnknownDtoSchema>

export const PageHistoricalEventDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageHistoricalEventDto' }),
)

export type PageHistoricalEventDto = v.InferOutput<typeof PageHistoricalEventDtoSchema>

export const PageIntegerSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageInteger' }),
)

export type PageInteger = v.InferOutput<typeof PageIntegerSchema>

export const PagePageHashKnownDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PagePageHashKnownDto' }),
)

export type PagePageHashKnownDto = v.InferOutput<typeof PagePageHashKnownDtoSchema>

export const PagePageHashMatchDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PagePageHashMatchDto' }),
)

export type PagePageHashMatchDto = v.InferOutput<typeof PagePageHashMatchDtoSchema>

export const PagePageHashUnknownDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PagePageHashUnknownDto' }),
)

export type PagePageHashUnknownDto = v.InferOutput<typeof PagePageHashUnknownDtoSchema>

export const ReadListDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ReadListDto' }),
)

export type ReadListDto = v.InferOutput<typeof ReadListDtoSchema>

export const PageReadListDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageReadListDto' }),
)

export type PageReadListDto = v.InferOutput<typeof PageReadListDtoSchema>

export const PageResponseNotableEntityDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PageResponseNotableEntityDto' }),
)

export type PageResponseNotableEntityDto = v.InferOutput<typeof PageResponseNotableEntityDtoSchema>

export const PageResponseStringSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PageResponseString' }),
)

export type PageResponseString = v.InferOutput<typeof PageResponseStringSchema>

export const SeriesMetadataDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SeriesMetadataDto' }),
)

export type SeriesMetadataDto = v.InferOutput<typeof SeriesMetadataDtoSchema>

export const SeriesDtoSchema = v.pipe(
  v.object({
    booksCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    booksInProgressCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    booksMetadata: BookMetadataAggregationDtoSchema,
    booksReadCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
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
  }),
  v.metadata({ ref: 'SeriesDto' }),
)

export type SeriesDto = v.InferOutput<typeof SeriesDtoSchema>

export const PageSeriesDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageSeriesDto' }),
)

export type PageSeriesDto = v.InferOutput<typeof PageSeriesDtoSchema>

export const PageStringSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageString' }),
)

export type PageString = v.InferOutput<typeof PageStringSchema>

export const PasswordUpdateDtoSchema = v.pipe(
  v.object({ password: v.pipe(v.string(), v.minCodePoints(1)) }),
  v.metadata({ ref: 'PasswordUpdateDto' }),
)

export type PasswordUpdateDto = v.InferOutput<typeof PasswordUpdateDtoSchema>

export const R2DeviceSchema = v.pipe(
  v.object({ id: v.string(), name: v.string() }),
  v.metadata({ ref: 'R2Device' }),
)

export type R2Device = v.InferOutput<typeof R2DeviceSchema>

export const TextSchema = v.pipe(
  v.partial(v.object({ after: v.string(), before: v.string(), highlight: v.string() })),
  v.metadata({ ref: 'Text' }),
)

export type Text = v.InferOutput<typeof TextSchema>

export const R2LocatorSchema = v.pipe(
  v.object({
    href: v.string(),
    koboSpan: v.optional(v.string()),
    locations: v.optional(LocationSchema),
    text: v.optional(TextSchema),
    title: v.optional(v.string()),
    type: v.string(),
  }),
  v.metadata({ ref: 'R2Locator' }),
)

export type R2Locator = v.InferOutput<typeof R2LocatorSchema>

export const R2PositionsSchema = v.pipe(
  v.object({
    positions: v.array(R2LocatorSchema),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ ref: 'R2Positions' }),
)

export type R2Positions = v.InferOutput<typeof R2PositionsSchema>

export const R2ProgressionSchema = v.pipe(
  v.object({
    device: R2DeviceSchema,
    locator: R2LocatorSchema,
    modified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'R2Progression' }),
)

export type R2Progression = v.InferOutput<typeof R2ProgressionSchema>

export const ReadListCreationDtoSchema = v.pipe(
  v.object({
    bookIds: v.pipe(v.array(v.string()), v.minLength(1)),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    ordered: v.boolean(),
    summary: v.string(),
  }),
  v.metadata({ ref: 'ReadListCreationDto' }),
)

export type ReadListCreationDto = v.InferOutput<typeof ReadListCreationDtoSchema>

export const ReadListMatchDtoSchema = v.pipe(
  v.object({ errorCode: v.string(), name: v.string() }),
  v.metadata({ ref: 'ReadListMatchDto' }),
)

export type ReadListMatchDto = v.InferOutput<typeof ReadListMatchDtoSchema>

export const ReadListRequestBookDtoSchema = v.pipe(
  v.object({
    number: v.string(),
    series: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  v.metadata({ ref: 'ReadListRequestBookDto' }),
)

export type ReadListRequestBookDto = v.InferOutput<typeof ReadListRequestBookDtoSchema>

export const ReadListRequestBookMatchBookDtoSchema = v.pipe(
  v.object({ bookId: v.string(), number: v.string(), title: v.string() }),
  v.metadata({ ref: 'ReadListRequestBookMatchBookDto' }),
)

export type ReadListRequestBookMatchBookDto = v.InferOutput<
  typeof ReadListRequestBookMatchBookDtoSchema
>

export const ReadListRequestBookMatchSeriesDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ReadListRequestBookMatchSeriesDto' }),
)

export type ReadListRequestBookMatchSeriesDto = v.InferOutput<
  typeof ReadListRequestBookMatchSeriesDtoSchema
>

export const ReadListRequestBookMatchDtoSchema = v.pipe(
  v.object({
    books: v.array(ReadListRequestBookMatchBookDtoSchema),
    series: ReadListRequestBookMatchSeriesDtoSchema,
  }),
  v.metadata({ ref: 'ReadListRequestBookMatchDto' }),
)

export type ReadListRequestBookMatchDto = v.InferOutput<typeof ReadListRequestBookMatchDtoSchema>

export const ReadListRequestBookMatchesDtoSchema = v.pipe(
  v.object({
    matches: v.array(ReadListRequestBookMatchDtoSchema),
    request: ReadListRequestBookDtoSchema,
  }),
  v.metadata({ ref: 'ReadListRequestBookMatchesDto' }),
)

export type ReadListRequestBookMatchesDto = v.InferOutput<
  typeof ReadListRequestBookMatchesDtoSchema
>

export const ReadListRequestMatchDtoSchema = v.pipe(
  v.object({
    errorCode: v.string(),
    readListMatch: ReadListMatchDtoSchema,
    requests: v.array(ReadListRequestBookMatchesDtoSchema),
  }),
  v.metadata({ ref: 'ReadListRequestMatchDto' }),
)

export type ReadListRequestMatchDto = v.InferOutput<typeof ReadListRequestMatchDtoSchema>

export const ReadListUpdateDtoSchema = v.pipe(
  v.partial(
    v.object({
      bookIds: v.array(v.string()),
      name: v.string(),
      ordered: v.boolean(),
      summary: v.string(),
    }),
  ),
  v.metadata({ ref: 'ReadListUpdateDto' }),
)

export type ReadListUpdateDto = v.InferOutput<typeof ReadListUpdateDtoSchema>

export const ReadProgressUpdateDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completed: v.boolean(),
        page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    ),
    v.description(
      'page can be omitted if completed is set to true. completed can be omitted, and will be set accordingly depending on the page passed and the total number of pages in the book.',
    ),
  ),
  v.metadata({ ref: 'ReadProgressUpdateDto' }),
)

export type ReadProgressUpdateDto = v.InferOutput<typeof ReadProgressUpdateDtoSchema>

export const ReleaseDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ReleaseDto' }),
)

export type ReleaseDto = v.InferOutput<typeof ReleaseDtoSchema>

export const ScanRequestDtoSchema = v.pipe(
  v.object({ path: v.string() }),
  v.metadata({ ref: 'ScanRequestDto' }),
)

export type ScanRequestDto = v.InferOutput<typeof ScanRequestDtoSchema>

export const SearchConditionAgeRatingSchema = v.pipe(
  v.object({ ageRating: SearchOperatorNumericNullableIntegerSchema }),
  v.metadata({ ref: 'SearchConditionAgeRating' }),
)

export type SearchConditionAgeRating = v.InferOutput<typeof SearchConditionAgeRatingSchema>

export const SearchConditionCollectionIdSchema = v.pipe(
  v.object({ collectionId: SearchOperatorEqualityStringSchema }),
  v.metadata({ ref: 'SearchConditionCollectionId' }),
)

export type SearchConditionCollectionId = v.InferOutput<typeof SearchConditionCollectionIdSchema>

export const SearchConditionCompleteSchema = v.pipe(
  v.object({ complete: SearchOperatorBooleanSchema }),
  v.metadata({ ref: 'SearchConditionComplete' }),
)

export type SearchConditionComplete = v.InferOutput<typeof SearchConditionCompleteSchema>

export const SearchConditionTitleSortSchema = v.pipe(
  v.object({ titleSort: SearchOperatorStringSchema }),
  v.metadata({ ref: 'SearchConditionTitleSort' }),
)

export type SearchConditionTitleSort = v.InferOutput<typeof SearchConditionTitleSortSchema>

export const SearchConditionSharingLabelSchema = v.pipe(
  v.object({ sharingLabel: SearchOperatorEqualityNullableStringSchema }),
  v.metadata({ ref: 'SearchConditionSharingLabel' }),
)

export type SearchConditionSharingLabel = v.InferOutput<typeof SearchConditionSharingLabelSchema>

export const SearchConditionPublisherSchema = v.pipe(
  v.object({ publisher: SearchOperatorEqualityStringSchema }),
  v.metadata({ ref: 'SearchConditionPublisher' }),
)

export type SearchConditionPublisher = v.InferOutput<typeof SearchConditionPublisherSchema>

export const SearchConditionLanguageSchema = v.pipe(
  v.object({ language: SearchOperatorEqualityStringSchema }),
  v.metadata({ ref: 'SearchConditionLanguage' }),
)

export type SearchConditionLanguage = v.InferOutput<typeof SearchConditionLanguageSchema>

export const SearchConditionGenreSchema = v.pipe(
  v.object({ genre: SearchOperatorEqualityNullableStringSchema }),
  v.metadata({ ref: 'SearchConditionGenre' }),
)

export type SearchConditionGenre = v.InferOutput<typeof SearchConditionGenreSchema>

export const SearchConditionSeriesStatusSchema = v.pipe(
  v.object({ seriesStatus: SearchOperatorEqualityStatusSchema }),
  v.metadata({ ref: 'SearchConditionSeriesStatus' }),
)

export type SearchConditionSeriesStatus = v.InferOutput<typeof SearchConditionSeriesStatusSchema>

type SearchConditionAllOfSeriesType = { allOf: v.InferOutput<typeof SearchConditionSeriesSchema>[] }

export const SearchConditionAllOfSeriesSchema: v.GenericSchema<SearchConditionAllOfSeriesType> =
  v.pipe(
    v.object({ allOf: v.array(v.lazy(() => SearchConditionSeriesSchema)) }),
    v.metadata({ ref: 'SearchConditionAllOfSeries' }),
  )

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

export const SearchConditionSeriesSchema: v.GenericSchema<SearchConditionSeriesType> = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'SearchConditionSeries' }),
)

export type SearchConditionSeries = v.InferOutput<typeof SearchConditionSeriesSchema>

type SearchConditionAnyOfSeriesType = { anyOf: v.InferOutput<typeof SearchConditionSeriesSchema>[] }

export const SearchConditionAnyOfSeriesSchema: v.GenericSchema<SearchConditionAnyOfSeriesType> =
  v.pipe(
    v.object({ anyOf: v.array(v.lazy(() => SearchConditionSeriesSchema)) }),
    v.metadata({ ref: 'SearchConditionAnyOfSeries' }),
  )

export type SearchConditionAnyOfSeries = v.InferOutput<typeof SearchConditionAnyOfSeriesSchema>

export const SeriesMetadataUpdateDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SeriesMetadataUpdateDto' }),
)

export type SeriesMetadataUpdateDto = v.InferOutput<typeof SeriesMetadataUpdateDtoSchema>

export const SeriesSearchSchema = v.pipe(
  v.partial(v.object({ condition: SearchConditionSeriesSchema, fullTextSearch: v.string() })),
  v.metadata({ ref: 'SeriesSearch' }),
)

export type SeriesSearch = v.InferOutput<typeof SeriesSearchSchema>

export const SettingMultiSourceIntegerSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SettingMultiSourceInteger' }),
)

export type SettingMultiSourceInteger = v.InferOutput<typeof SettingMultiSourceIntegerSchema>

export const SettingMultiSourceStringSchema = v.pipe(
  v.partial(
    v.object({
      configurationSource: v.string(),
      databaseSource: v.string(),
      effectiveValue: v.string(),
    }),
  ),
  v.metadata({ ref: 'SettingMultiSourceString' }),
)

export type SettingMultiSourceString = v.InferOutput<typeof SettingMultiSourceStringSchema>

export const SettingsDtoSchema = v.pipe(
  v.partial(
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
      taskPoolSize: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      thumbnailSize: v.picklist(['DEFAULT', 'MEDIUM', 'LARGE', 'XLARGE']),
    }),
  ),
  v.metadata({ ref: 'SettingsDto' }),
)

export type SettingsDto = v.InferOutput<typeof SettingsDtoSchema>

export const SettingsUpdateDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SettingsUpdateDto' }),
)

export type SettingsUpdateDto = v.InferOutput<typeof SettingsUpdateDtoSchema>

export const SharedLibrariesUpdateDtoSchema = v.pipe(
  v.object({
    all: v.boolean(),
    libraryIds: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  v.metadata({ ref: 'SharedLibrariesUpdateDto' }),
)

export type SharedLibrariesUpdateDto = v.InferOutput<typeof SharedLibrariesUpdateDtoSchema>

export const StreamingResponseBodySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'StreamingResponseBody' }),
)

export type StreamingResponseBody = v.InferOutput<typeof StreamingResponseBodySchema>

export const TachiyomiReadProgressDtoSchema = v.pipe(
  v.object({
    booksCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    booksInProgressCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    booksReadCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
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
  }),
  v.metadata({ ref: 'TachiyomiReadProgressDto' }),
)

export type TachiyomiReadProgressDto = v.InferOutput<typeof TachiyomiReadProgressDtoSchema>

export const TachiyomiReadProgressUpdateDtoSchema = v.pipe(
  v.object({
    lastBookRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ ref: 'TachiyomiReadProgressUpdateDto' }),
)

export type TachiyomiReadProgressUpdateDto = v.InferOutput<
  typeof TachiyomiReadProgressUpdateDtoSchema
>

export const TachiyomiReadProgressUpdateV2DtoSchema = v.pipe(
  v.object({
    lastBookNumberSortRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  v.metadata({ ref: 'TachiyomiReadProgressUpdateV2Dto' }),
)

export type TachiyomiReadProgressUpdateV2Dto = v.InferOutput<
  typeof TachiyomiReadProgressUpdateV2DtoSchema
>

export const TachiyomiReadProgressV2DtoSchema = v.pipe(
  v.object({
    booksCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    booksInProgressCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    booksReadCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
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
  }),
  v.metadata({ ref: 'TachiyomiReadProgressV2Dto' }),
)

export type TachiyomiReadProgressV2Dto = v.InferOutput<typeof TachiyomiReadProgressV2DtoSchema>

export const ThumbnailBookDtoSchema = v.pipe(
  v.object({
    bookId: v.string(),
    fileSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'ThumbnailBookDto' }),
)

export type ThumbnailBookDto = v.InferOutput<typeof ThumbnailBookDtoSchema>

export const ThumbnailReadListDtoSchema = v.pipe(
  v.object({
    fileSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'ThumbnailReadListDto' }),
)

export type ThumbnailReadListDto = v.InferOutput<typeof ThumbnailReadListDtoSchema>

export const ThumbnailSeriesCollectionDtoSchema = v.pipe(
  v.object({
    collectionId: v.string(),
    fileSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'ThumbnailSeriesCollectionDto' }),
)

export type ThumbnailSeriesCollectionDto = v.InferOutput<typeof ThumbnailSeriesCollectionDtoSchema>

export const ThumbnailSeriesDtoSchema = v.pipe(
  v.object({
    fileSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'ThumbnailSeriesDto' }),
)

export type ThumbnailSeriesDto = v.InferOutput<typeof ThumbnailSeriesDtoSchema>

export const TransientBookDtoSchema = v.pipe(
  v.object({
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
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.string(),
    url: v.string(),
  }),
  v.metadata({ ref: 'TransientBookDto' }),
)

export type TransientBookDto = v.InferOutput<typeof TransientBookDtoSchema>

export const UserCreationDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserCreationDto' }),
)

export type UserCreationDto = v.InferOutput<typeof UserCreationDtoSchema>

export const UserDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserDto' }),
)

export type UserDto = v.InferOutput<typeof UserDtoSchema>

export const UserUpdateDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserUpdateDto' }),
)

export type UserUpdateDto = v.InferOutput<typeof UserUpdateDtoSchema>

export const ViolationSchema = v.pipe(
  v.partial(v.object({ fieldName: v.string(), message: v.string() })),
  v.metadata({ ref: 'Violation' }),
)

export type Violation = v.InferOutput<typeof ViolationSchema>

export const ValidationErrorResponseSchema = v.pipe(
  v.object({ violations: v.array(ViolationSchema) }),
  v.metadata({ ref: 'ValidationErrorResponse' }),
)

export type ValidationErrorResponse = v.InferOutput<typeof ValidationErrorResponseSchema>

export const WPLinkDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WPLinkDto' }),
)

export type WPLinkDto = v.InferOutput<typeof WPLinkDtoSchema>

export const WPContributorDtoSchema = v.pipe(
  v.object({
    links: v.array(WPLinkDtoSchema),
    name: v.string(),
    position: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  }),
  v.metadata({ ref: 'WPContributorDto' }),
)

export type WPContributorDto = v.InferOutput<typeof WPContributorDtoSchema>

export const WPBelongsToDtoSchema = v.pipe(
  v.object({
    collection: v.array(WPContributorDtoSchema),
    series: v.array(WPContributorDtoSchema),
  }),
  v.metadata({ ref: 'WPBelongsToDto' }),
)

export type WPBelongsToDto = v.InferOutput<typeof WPBelongsToDtoSchema>

export const WPMetadataDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WPMetadataDto' }),
)

export type WPMetadataDto = v.InferOutput<typeof WPMetadataDtoSchema>

export const WPPublicationDtoSchema = v.pipe(
  v.object({
    context: v.optional(v.string()),
    images: v.array(WPLinkDtoSchema),
    landmarks: v.array(WPLinkDtoSchema),
    links: v.array(WPLinkDtoSchema),
    metadata: WPMetadataDtoSchema,
    pageList: v.array(WPLinkDtoSchema),
    readingOrder: v.array(WPLinkDtoSchema),
    resources: v.array(WPLinkDtoSchema),
    toc: v.array(WPLinkDtoSchema),
  }),
  v.metadata({ ref: 'WPPublicationDto' }),
)

export type WPPublicationDto = v.InferOutput<typeof WPPublicationDtoSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
