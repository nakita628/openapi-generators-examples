import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AgeRestrictionDtoSchema = z.object({
  age: z.int32(),
  restriction: z.enum(['ALLOW_ONLY', 'EXCLUDE']),
})

export type AgeRestrictionDto = z.infer<typeof AgeRestrictionDtoSchema>

export const AgeRestrictionUpdateDtoSchema = z.object({
  age: z.int32(),
  restriction: z.enum(['ALLOW_ONLY', 'EXCLUDE', 'NONE']),
})

export type AgeRestrictionUpdateDto = z.infer<typeof AgeRestrictionUpdateDtoSchema>

export const AlternateTitleDtoSchema = z.object({ label: z.string(), title: z.string() })

export type AlternateTitleDto = z.infer<typeof AlternateTitleDtoSchema>

export const AlternateTitleUpdateDtoSchema = z.object({
  label: z.string().min(1),
  title: z.string().min(1),
})

export type AlternateTitleUpdateDto = z.infer<typeof AlternateTitleUpdateDtoSchema>

export const ApiKeyDtoSchema = z.object({
  comment: z.string(),
  createdDate: z.iso.datetime({ offset: true }),
  id: z.string(),
  key: z.string(),
  lastModifiedDate: z.iso.datetime({ offset: true }),
  userId: z.string(),
})

export type ApiKeyDto = z.infer<typeof ApiKeyDtoSchema>

export const ApiKeyRequestDtoSchema = z.object({ comment: z.string().min(1) })

export type ApiKeyRequestDto = z.infer<typeof ApiKeyRequestDtoSchema>

export const AuthenticationActivityDtoSchema = z.object({
  apiKeyComment: z.string().exactOptional(),
  apiKeyId: z.string().exactOptional(),
  dateTime: z.iso.datetime({ offset: true }),
  email: z.string().exactOptional(),
  error: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  source: z.string().exactOptional(),
  success: z.boolean(),
  userAgent: z.string().exactOptional(),
  userId: z.string().exactOptional(),
})

export type AuthenticationActivityDto = z.infer<typeof AuthenticationActivityDtoSchema>

export const AuthorDtoSchema = z.object({ name: z.string(), role: z.string() })

export type AuthorDto = z.infer<typeof AuthorDtoSchema>

export const AuthorUpdateDtoSchema = z.object({ name: z.string().min(1), role: z.string().min(1) })

export type AuthorUpdateDto = z.infer<typeof AuthorUpdateDtoSchema>

export const MediaDtoSchema = z.object({
  comment: z.string(),
  epubDivinaCompatible: z.boolean(),
  epubIsKepub: z.boolean(),
  mediaProfile: z.string(),
  mediaType: z.string(),
  pagesCount: z.int32(),
  status: z.string(),
})

export type MediaDto = z.infer<typeof MediaDtoSchema>

export const WebLinkDtoSchema = z.object({ label: z.string(), url: z.string() })

export type WebLinkDto = z.infer<typeof WebLinkDtoSchema>

export const NotableEntityDtoSchema = z.object({ kind: z.string(), name: z.string() })

export type NotableEntityDto = z.infer<typeof NotableEntityDtoSchema>

export const BookMetadataDtoSchema = z.object({
  authors: z.array(AuthorDtoSchema),
  authorsLock: z.boolean(),
  created: z.iso.datetime({ offset: true }),
  isbn: z.string(),
  isbnLock: z.boolean(),
  lastModified: z.iso.datetime({ offset: true }),
  links: z.array(WebLinkDtoSchema),
  linksLock: z.boolean(),
  notableEntities: z.array(NotableEntityDtoSchema),
  notableEntitiesLock: z.boolean(),
  number: z.string(),
  numberLock: z.boolean(),
  numberSort: z.float32(),
  numberSortLock: z.boolean(),
  releaseDate: z.iso.date().exactOptional(),
  releaseDateLock: z.boolean(),
  summary: z.string(),
  summaryLock: z.boolean(),
  tags: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  tagsLock: z.boolean(),
  title: z.string(),
  titleLock: z.boolean(),
})

export type BookMetadataDto = z.infer<typeof BookMetadataDtoSchema>

export const ReadProgressDtoSchema = z.object({
  completed: z.boolean(),
  created: z.iso.datetime({ offset: true }),
  deviceId: z.string(),
  deviceName: z.string(),
  lastModified: z.iso.datetime({ offset: true }),
  page: z.int32(),
  readDate: z.iso.datetime({ offset: true }),
})

export type ReadProgressDto = z.infer<typeof ReadProgressDtoSchema>

export const BookDtoSchema = z.object({
  created: z.iso.datetime({ offset: true }),
  deleted: z.boolean(),
  fileHash: z.string(),
  fileLastModified: z.iso.datetime({ offset: true }),
  id: z.string(),
  lastModified: z.iso.datetime({ offset: true }),
  libraryId: z.string(),
  media: MediaDtoSchema,
  metadata: BookMetadataDtoSchema,
  name: z.string(),
  number: z.int32(),
  oneshot: z.boolean(),
  readProgress: ReadProgressDtoSchema.exactOptional(),
  seriesId: z.string(),
  seriesTitle: z.string(),
  size: z.string(),
  sizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  url: z.string(),
})

export type BookDto = z.infer<typeof BookDtoSchema>

export const BookImportDtoSchema = z.object({
  destinationName: z.string().exactOptional(),
  seriesId: z.string(),
  sourceFile: z.string(),
  upgradeBookId: z.string().exactOptional(),
})

export type BookImportDto = z.infer<typeof BookImportDtoSchema>

export const BookImportBatchDtoSchema = z.object({
  books: z.array(BookImportDtoSchema),
  copyMode: z.enum(['MOVE', 'COPY', 'HARDLINK']),
})

export type BookImportBatchDto = z.infer<typeof BookImportBatchDtoSchema>

export const BookMetadataAggregationDtoSchema = z.object({
  authors: z.array(AuthorDtoSchema),
  created: z.iso.datetime({ offset: true }),
  lastModified: z.iso.datetime({ offset: true }),
  notableEntities: z.array(NotableEntityDtoSchema),
  releaseDate: z.iso.date().exactOptional(),
  summary: z.string(),
  summaryNumber: z.string(),
  tags: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export type BookMetadataAggregationDto = z.infer<typeof BookMetadataAggregationDtoSchema>

export const WebLinkUpdateDtoSchema = z.object({
  label: z.string().min(1),
  url: z.string().exactOptional(),
})

export type WebLinkUpdateDto = z.infer<typeof WebLinkUpdateDtoSchema>

export const NotableEntityUpdateDtoSchema = z.object({
  kind: z.string().min(1),
  name: z.string().min(1),
})

export type NotableEntityUpdateDto = z.infer<typeof NotableEntityUpdateDtoSchema>

export const BookMetadataUpdateDtoSchema = z
  .object({
    authors: z.array(AuthorUpdateDtoSchema).exactOptional(),
    authorsLock: z.boolean().exactOptional(),
    isbn: z.string().exactOptional(),
    isbnLock: z.boolean().exactOptional(),
    links: z.array(WebLinkUpdateDtoSchema).exactOptional(),
    linksLock: z.boolean().exactOptional(),
    notableEntities: z.array(NotableEntityUpdateDtoSchema).exactOptional(),
    notableEntitiesLock: z.boolean().exactOptional(),
    number: z.string().exactOptional(),
    numberLock: z.boolean().exactOptional(),
    numberSort: z.float32().exactOptional(),
    numberSortLock: z.boolean().exactOptional(),
    releaseDate: z.iso.date().exactOptional(),
    releaseDateLock: z.boolean().exactOptional(),
    summary: z.string().exactOptional(),
    summaryLock: z.boolean().exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    tagsLock: z.boolean().exactOptional(),
    title: z.string().exactOptional(),
    titleLock: z.boolean().exactOptional(),
  })
  .meta({
    description:
      "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
  })

export type BookMetadataUpdateDto = z.infer<typeof BookMetadataUpdateDtoSchema>

export const SearchOperatorIsSchema = z.object({ value: z.any() })

export type SearchOperatorIs = z.infer<typeof SearchOperatorIsSchema>

export const SearchOperatorIsNotSchema = z.object({ value: z.any() })

export type SearchOperatorIsNot = z.infer<typeof SearchOperatorIsNotSchema>

export const SearchOperatorEqualityStringSchema = z.xor([
  z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
  z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
])

export type SearchOperatorEqualityString = z.infer<typeof SearchOperatorEqualityStringSchema>

export const SearchConditionLibraryIdSchema = z.object({
  libraryId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionLibraryId = z.infer<typeof SearchConditionLibraryIdSchema>

export const SearchConditionReadListIdSchema = z.object({
  readListId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionReadListId = z.infer<typeof SearchConditionReadListIdSchema>

export const SearchConditionSeriesIdSchema = z.object({
  seriesId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionSeriesId = z.infer<typeof SearchConditionSeriesIdSchema>

type SearchOperatorBooleanType =
  | z.infer<typeof SearchOperatorIsTrueSchema>
  | z.infer<typeof SearchOperatorIsFalseSchema>

export const SearchOperatorBooleanSchema: z.ZodType<SearchOperatorBooleanType> = z.xor([
  z.intersection(
    z.lazy(() => SearchOperatorIsTrueSchema),
    z.object({ operator: z.literal('isTrue') }),
  ),
  z.intersection(
    z.lazy(() => SearchOperatorIsFalseSchema),
    z.object({ operator: z.literal('isFalse') }),
  ),
])

export type SearchOperatorBoolean = z.infer<typeof SearchOperatorBooleanSchema>

type SearchOperatorIsTrueType = z.infer<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsTrueSchema: z.ZodType<SearchOperatorIsTrueType> = z.lazy(
  () => SearchOperatorBooleanSchema,
)

export type SearchOperatorIsTrue = z.infer<typeof SearchOperatorIsTrueSchema>

type SearchOperatorIsFalseType = z.infer<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsFalseSchema: z.ZodType<SearchOperatorIsFalseType> = z.lazy(
  () => SearchOperatorBooleanSchema,
)

export type SearchOperatorIsFalse = z.infer<typeof SearchOperatorIsFalseSchema>

export const SearchConditionDeletedSchema = z.object({ deleted: SearchOperatorBooleanSchema })

export type SearchConditionDeleted = z.infer<typeof SearchConditionDeletedSchema>

export const SearchConditionOneShotSchema = z.object({ oneShot: SearchOperatorBooleanSchema })

export type SearchConditionOneShot = z.infer<typeof SearchConditionOneShotSchema>

export const SearchOperatorBeginsWithSchema = z.object({ value: z.string() })

export type SearchOperatorBeginsWith = z.infer<typeof SearchOperatorBeginsWithSchema>

export const SearchOperatorDoesNotBeginWithSchema = z.object({ value: z.string() })

export type SearchOperatorDoesNotBeginWith = z.infer<typeof SearchOperatorDoesNotBeginWithSchema>

export const SearchOperatorContainsSchema = z.object({ value: z.string() })

export type SearchOperatorContains = z.infer<typeof SearchOperatorContainsSchema>

export const SearchOperatorDoesNotContainSchema = z.object({ value: z.string() })

export type SearchOperatorDoesNotContain = z.infer<typeof SearchOperatorDoesNotContainSchema>

export const SearchOperatorEndsWithSchema = z.object({ value: z.string() })

export type SearchOperatorEndsWith = z.infer<typeof SearchOperatorEndsWithSchema>

export const SearchOperatorDoesNotEndWithSchema = z.object({ value: z.string() })

export type SearchOperatorDoesNotEndWith = z.infer<typeof SearchOperatorDoesNotEndWithSchema>

export const SearchOperatorStringSchema = z.xor([
  z.intersection(SearchOperatorBeginsWithSchema, z.object({ operator: z.literal('beginsWith') })),
  z.intersection(
    SearchOperatorDoesNotBeginWithSchema,
    z.object({ operator: z.literal('doesNotBeginWith') }),
  ),
  z.intersection(SearchOperatorContainsSchema, z.object({ operator: z.literal('contains') })),
  z.intersection(
    SearchOperatorDoesNotContainSchema,
    z.object({ operator: z.literal('doesNotContain') }),
  ),
  z.intersection(SearchOperatorEndsWithSchema, z.object({ operator: z.literal('endsWith') })),
  z.intersection(
    SearchOperatorDoesNotEndWithSchema,
    z.object({ operator: z.literal('doesNotEndWith') }),
  ),
  z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
  z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
])

export type SearchOperatorString = z.infer<typeof SearchOperatorStringSchema>

export const SearchConditionTitleSchema = z.object({ title: SearchOperatorStringSchema })

export type SearchConditionTitle = z.infer<typeof SearchConditionTitleSchema>

export const SearchOperatorBeforeSchema = z.object({ dateTime: z.iso.datetime({ offset: true }) })

export type SearchOperatorBefore = z.infer<typeof SearchOperatorBeforeSchema>

export const SearchOperatorAfterSchema = z.object({ dateTime: z.iso.datetime({ offset: true }) })

export type SearchOperatorAfter = z.infer<typeof SearchOperatorAfterSchema>

export const SearchOperatorIsInTheLastSchema = z.object({ duration: z.string() })

export type SearchOperatorIsInTheLast = z.infer<typeof SearchOperatorIsInTheLastSchema>

export const SearchOperatorIsNotInTheLastSchema = z.object({ duration: z.string() })

export type SearchOperatorIsNotInTheLast = z.infer<typeof SearchOperatorIsNotInTheLastSchema>

type SearchOperatorDateType =
  | z.infer<typeof SearchOperatorBeforeSchema>
  | z.infer<typeof SearchOperatorAfterSchema>
  | z.infer<typeof SearchOperatorIsInTheLastSchema>
  | z.infer<typeof SearchOperatorIsNotInTheLastSchema>
  | z.infer<typeof SearchOperatorIsNullSchema>
  | z.infer<typeof SearchOperatorIsNotNullSchema>

export const SearchOperatorDateSchema: z.ZodType<SearchOperatorDateType> = z.xor([
  z.intersection(SearchOperatorBeforeSchema, z.object({ operator: z.literal('before') })),
  z.intersection(SearchOperatorAfterSchema, z.object({ operator: z.literal('after') })),
  z.intersection(SearchOperatorIsInTheLastSchema, z.object({ operator: z.literal('isInTheLast') })),
  z.intersection(
    SearchOperatorIsNotInTheLastSchema,
    z.object({ operator: z.literal('isNotInTheLast') }),
  ),
  z.intersection(
    z.lazy(() => SearchOperatorIsNullSchema),
    z.object({ operator: z.literal('isNull') }),
  ),
  z.intersection(
    z.lazy(() => SearchOperatorIsNotNullSchema),
    z.object({ operator: z.literal('isNotNull') }),
  ),
])

export type SearchOperatorDate = z.infer<typeof SearchOperatorDateSchema>

type SearchOperatorIsNullType = z.infer<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNullSchema: z.ZodType<SearchOperatorIsNullType> = z.lazy(
  () => SearchOperatorDateSchema,
)

export type SearchOperatorIsNull = z.infer<typeof SearchOperatorIsNullSchema>

type SearchOperatorIsNotNullType = z.infer<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNotNullSchema: z.ZodType<SearchOperatorIsNotNullType> = z.lazy(
  () => SearchOperatorDateSchema,
)

export type SearchOperatorIsNotNull = z.infer<typeof SearchOperatorIsNotNullSchema>

export const SearchConditionReleaseDateSchema = z.object({ releaseDate: SearchOperatorDateSchema })

export type SearchConditionReleaseDate = z.infer<typeof SearchConditionReleaseDateSchema>

export const SearchOperatorGreaterThanSchema = z.object({ value: z.any() })

export type SearchOperatorGreaterThan = z.infer<typeof SearchOperatorGreaterThanSchema>

export const SearchOperatorLessThanSchema = z.object({ value: z.any() })

export type SearchOperatorLessThan = z.infer<typeof SearchOperatorLessThanSchema>

type SearchOperatorEqualityNullableStringType =
  | z.infer<typeof SearchOperatorIsSchema>
  | z.infer<typeof SearchOperatorIsNotSchema>
  | z.infer<typeof SearchOperatorIsNullTSchema>
  | z.infer<typeof SearchOperatorIsNotNullTSchema>

export const SearchOperatorEqualityNullableStringSchema: z.ZodType<SearchOperatorEqualityNullableStringType> =
  z.xor([
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
    z.intersection(
      z.lazy(() => SearchOperatorIsNullTSchema),
      z.object({ operator: z.literal('isNull') }),
    ),
    z.intersection(
      z.lazy(() => SearchOperatorIsNotNullTSchema),
      z.object({ operator: z.literal('isNotNull') }),
    ),
  ])

export type SearchOperatorEqualityNullableString = z.infer<
  typeof SearchOperatorEqualityNullableStringSchema
>

type SearchOperatorIsNullTType = z.infer<typeof SearchOperatorNumericNullableIntegerSchema> &
  z.infer<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNullTSchema: z.ZodType<SearchOperatorIsNullTType> = z.intersection(
  z.lazy(() => SearchOperatorNumericNullableIntegerSchema),
  z.lazy(() => SearchOperatorEqualityNullableStringSchema),
)

export type SearchOperatorIsNullT = z.infer<typeof SearchOperatorIsNullTSchema>

type SearchOperatorNumericNullableIntegerType =
  | z.infer<typeof SearchOperatorGreaterThanSchema>
  | z.infer<typeof SearchOperatorLessThanSchema>
  | z.infer<typeof SearchOperatorIsNullTSchema>
  | z.infer<typeof SearchOperatorIsNotNullTSchema>
  | z.infer<typeof SearchOperatorIsSchema>
  | z.infer<typeof SearchOperatorIsNotSchema>

export const SearchOperatorNumericNullableIntegerSchema: z.ZodType<SearchOperatorNumericNullableIntegerType> =
  z.xor([
    z.intersection(
      SearchOperatorGreaterThanSchema,
      z.object({ operator: z.literal('greaterThan') }),
    ),
    z.intersection(SearchOperatorLessThanSchema, z.object({ operator: z.literal('lessThan') })),
    z.intersection(
      z.lazy(() => SearchOperatorIsNullTSchema),
      z.object({ operator: z.literal('isNull') }),
    ),
    z.intersection(
      z.lazy(() => SearchOperatorIsNotNullTSchema),
      z.object({ operator: z.literal('isNotNull') }),
    ),
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
  ])

export type SearchOperatorNumericNullableInteger = z.infer<
  typeof SearchOperatorNumericNullableIntegerSchema
>

type SearchOperatorIsNotNullTType = z.infer<typeof SearchOperatorNumericNullableIntegerSchema> &
  z.infer<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNotNullTSchema: z.ZodType<SearchOperatorIsNotNullTType> =
  z.intersection(
    z.lazy(() => SearchOperatorNumericNullableIntegerSchema),
    z.lazy(() => SearchOperatorEqualityNullableStringSchema),
  )

export type SearchOperatorIsNotNullT = z.infer<typeof SearchOperatorIsNotNullTSchema>

export const SearchConditionTagSchema = z.object({
  tag: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionTag = z.infer<typeof SearchConditionTagSchema>

export const SearchOperatorNumericTFloatSchema = z.xor([
  z.intersection(SearchOperatorGreaterThanSchema, z.object({ operator: z.literal('greaterThan') })),
  z.intersection(SearchOperatorLessThanSchema, z.object({ operator: z.literal('lessThan') })),
  z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
  z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
])

export type SearchOperatorNumericTFloat = z.infer<typeof SearchOperatorNumericTFloatSchema>

export const SearchConditionNumberSortSchema = z.object({
  numberSort: SearchOperatorNumericTFloatSchema,
})

export type SearchConditionNumberSort = z.infer<typeof SearchConditionNumberSortSchema>

export const SearchOperatorEqualityReadStatusSchema = z.xor([
  z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
  z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
])

export type SearchOperatorEqualityReadStatus = z.infer<
  typeof SearchOperatorEqualityReadStatusSchema
>

export const SearchConditionReadStatusSchema = z.object({
  readStatus: SearchOperatorEqualityReadStatusSchema,
})

export type SearchConditionReadStatus = z.infer<typeof SearchConditionReadStatusSchema>

export const SearchOperatorEqualityStatusSchema = z.xor([
  z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
  z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
])

export type SearchOperatorEqualityStatus = z.infer<typeof SearchOperatorEqualityStatusSchema>

export const SearchConditionMediaStatusSchema = z.object({
  mediaStatus: SearchOperatorEqualityStatusSchema,
})

export type SearchConditionMediaStatus = z.infer<typeof SearchConditionMediaStatusSchema>

export const SearchOperatorEqualityMediaProfileSchema = z.xor([
  z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
  z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
])

export type SearchOperatorEqualityMediaProfile = z.infer<
  typeof SearchOperatorEqualityMediaProfileSchema
>

export const SearchConditionMediaProfileSchema = z.object({
  mediaProfile: SearchOperatorEqualityMediaProfileSchema,
})

export type SearchConditionMediaProfile = z.infer<typeof SearchConditionMediaProfileSchema>

export const SearchOperatorEqualityAuthorMatchSchema = z.xor([
  z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
  z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
])

export type SearchOperatorEqualityAuthorMatch = z.infer<
  typeof SearchOperatorEqualityAuthorMatchSchema
>

export const SearchConditionAuthorSchema = z.object({
  author: SearchOperatorEqualityAuthorMatchSchema,
})

export type SearchConditionAuthor = z.infer<typeof SearchConditionAuthorSchema>

export const SearchOperatorEqualityNotableEntityMatchSchema = z.xor([
  z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
  z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
])

export type SearchOperatorEqualityNotableEntityMatch = z.infer<
  typeof SearchOperatorEqualityNotableEntityMatchSchema
>

export const SearchConditionNotableEntitySchema = z.object({
  notableEntity: SearchOperatorEqualityNotableEntityMatchSchema,
})

export type SearchConditionNotableEntity = z.infer<typeof SearchConditionNotableEntitySchema>

export const SearchOperatorEqualityPosterMatchSchema = z.xor([
  z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
  z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
])

export type SearchOperatorEqualityPosterMatch = z.infer<
  typeof SearchOperatorEqualityPosterMatchSchema
>

export const SearchConditionPosterSchema = z.object({
  poster: SearchOperatorEqualityPosterMatchSchema,
})

export type SearchConditionPoster = z.infer<typeof SearchConditionPosterSchema>

type SearchConditionBookType =
  | z.infer<typeof SearchConditionAnyOfBookSchema>
  | z.infer<typeof SearchConditionAllOfBookSchema>
  | z.infer<typeof SearchConditionLibraryIdSchema>
  | z.infer<typeof SearchConditionReadListIdSchema>
  | z.infer<typeof SearchConditionSeriesIdSchema>
  | z.infer<typeof SearchConditionDeletedSchema>
  | z.infer<typeof SearchConditionOneShotSchema>
  | z.infer<typeof SearchConditionTitleSchema>
  | z.infer<typeof SearchConditionReleaseDateSchema>
  | z.infer<typeof SearchConditionTagSchema>
  | z.infer<typeof SearchConditionNumberSortSchema>
  | z.infer<typeof SearchConditionReadStatusSchema>
  | z.infer<typeof SearchConditionMediaStatusSchema>
  | z.infer<typeof SearchConditionMediaProfileSchema>
  | z.infer<typeof SearchConditionAuthorSchema>
  | z.infer<typeof SearchConditionNotableEntitySchema>
  | z.infer<typeof SearchConditionPosterSchema>

export const SearchConditionBookSchema: z.ZodType<SearchConditionBookType> = z.xor([
  z.lazy(() => SearchConditionAnyOfBookSchema),
  z.lazy(() => SearchConditionAllOfBookSchema),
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

export type SearchConditionBook = z.infer<typeof SearchConditionBookSchema>

type SearchConditionAnyOfBookType = { anyOf: z.infer<typeof SearchConditionBookSchema>[] }

export const SearchConditionAnyOfBookSchema: z.ZodType<SearchConditionAnyOfBookType> = z.object({
  anyOf: z.array(z.lazy(() => SearchConditionBookSchema)),
})

export type SearchConditionAnyOfBook = z.infer<typeof SearchConditionAnyOfBookSchema>

type SearchConditionAllOfBookType = { allOf: z.infer<typeof SearchConditionBookSchema>[] }

export const SearchConditionAllOfBookSchema: z.ZodType<SearchConditionAllOfBookType> = z.object({
  allOf: z.array(z.lazy(() => SearchConditionBookSchema)),
})

export type SearchConditionAllOfBook = z.infer<typeof SearchConditionAllOfBookSchema>

export const BookSearchSchema = z.object({
  condition: SearchConditionBookSchema.exactOptional(),
  fullTextSearch: z.string().exactOptional(),
})

export type BookSearch = z.infer<typeof BookSearchSchema>

export const ClaimStatusSchema = z.object({ isClaimed: z.boolean() })

export type ClaimStatus = z.infer<typeof ClaimStatusSchema>

export const ClientSettingDtoSchema = z.object({
  allowUnauthorized: z.boolean().exactOptional(),
  value: z.string(),
})

export type ClientSettingDto = z.infer<typeof ClientSettingDtoSchema>

export const ClientSettingGlobalUpdateDtoSchema = z.object({
  allowUnauthorized: z.boolean(),
  value: z.string().min(1),
})

export type ClientSettingGlobalUpdateDto = z.infer<typeof ClientSettingGlobalUpdateDtoSchema>

export const ClientSettingUserUpdateDtoSchema = z.object({ value: z.string().min(1) })

export type ClientSettingUserUpdateDto = z.infer<typeof ClientSettingUserUpdateDtoSchema>

export const CollectionCreationDtoSchema = z.object({
  name: z.string().min(1),
  ordered: z.boolean(),
  seriesIds: z.array(z.string()).min(1),
})

export type CollectionCreationDto = z.infer<typeof CollectionCreationDtoSchema>

export const CollectionDtoSchema = z.object({
  createdDate: z.iso.datetime({ offset: true }),
  filtered: z.boolean(),
  id: z.string(),
  lastModifiedDate: z.iso.datetime({ offset: true }),
  name: z.string(),
  ordered: z.boolean(),
  seriesIds: z.array(z.string()),
})

export type CollectionDto = z.infer<typeof CollectionDtoSchema>

export const CollectionUpdateDtoSchema = z.object({
  name: z.string().exactOptional(),
  ordered: z.boolean().exactOptional(),
  seriesIds: z.array(z.string()).exactOptional(),
})

export type CollectionUpdateDto = z.infer<typeof CollectionUpdateDtoSchema>

export const PathDtoSchema = z.object({ name: z.string(), path: z.string(), type: z.string() })

export type PathDto = z.infer<typeof PathDtoSchema>

export const DirectoryListingDtoSchema = z.object({
  directories: z.array(PathDtoSchema),
  files: z.array(PathDtoSchema),
  parent: z.string().exactOptional(),
})

export type DirectoryListingDto = z.infer<typeof DirectoryListingDtoSchema>

export const DirectoryRequestDtoSchema = z.object({ path: z.string(), showFiles: z.boolean() })

export type DirectoryRequestDto = z.infer<typeof DirectoryRequestDtoSchema>

export const GroupCountDtoSchema = z.object({ count: z.int32(), group: z.string() })

export type GroupCountDto = z.infer<typeof GroupCountDtoSchema>

export const HistoricalEventDtoSchema = z.object({
  bookId: z.string().exactOptional(),
  id: z.string(),
  properties: z.record(z.string(), z.string()),
  seriesId: z.string().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }),
  type: z.string(),
})

export type HistoricalEventDto = z.infer<typeof HistoricalEventDtoSchema>

export const ItemAuthorDtoSchema = z.object({
  name: z
    .string()
    .meta({ description: "Author's name", examples: ['gotson'] })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'URL of a site owned by the author',
      examples: ['https://github.com/gotson'],
    })
    .exactOptional(),
})

export type ItemAuthorDto = z.infer<typeof ItemAuthorDtoSchema>

export const KomgaExtensionDtoSchema = z.object({
  read: z
    .boolean()
    .meta({
      description: 'Whether the current item has been marked read by the current user',
      examples: [false],
    }),
})

export type KomgaExtensionDto = z.infer<typeof KomgaExtensionDtoSchema>

export const ItemDtoSchema = z.object({
  _komga: KomgaExtensionDtoSchema.meta({
    description: 'Additional fields for the item',
  }).exactOptional(),
  author: ItemAuthorDtoSchema.meta({ description: 'Author of the item' }).exactOptional(),
  content_html: z
    .string()
    .meta({ description: 'HTML of the item', examples: ['<p>A longer text…</p>'] })
    .exactOptional(),
  date_modified: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Modification date in RFC 3339 format',
      examples: ['2023-12-15T00:00:00Z'],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique for that item for that feed over time',
      examples: ['https://komga.org/blog/ebook-drop2'],
    }),
  summary: z
    .string()
    .meta({
      description: 'A plain text sentence or two describing the item',
      examples: ['Version 1.9.0 contains the second feature drop for Ebooks support.'],
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: 'Tags describing the item', examples: ['upgrade', 'komga'] }),
  title: z
    .string()
    .meta({ description: 'Plain text title', examples: ['eBook drop 2'] })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'URL of the resource described by the item',
      examples: ['https://komga.org/blog/ebook-drop2'],
    })
    .exactOptional(),
})

export type ItemDto = z.infer<typeof ItemDtoSchema>

export const JsonFeedDtoSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Provides more detail on what the feed is about',
        examples: ['Latest Komga announcements'],
      })
      .exactOptional(),
    home_page_url: z
      .string()
      .meta({
        description: 'URL of the resource that the feed describes',
        examples: ['https://komga.org/blog'],
      })
      .exactOptional(),
    items: z.array(ItemDtoSchema),
    title: z.string().meta({ description: 'Name of the feed', examples: ['Announcements'] }),
    version: z
      .string()
      .meta({
        description: 'URL of the version of the format the feed uses',
        examples: ['https://jsonfeed.org/version/1'],
      }),
  })
  .meta({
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
  })

export type JsonFeedDto = z.infer<typeof JsonFeedDtoSchema>

export const LibraryCreationDtoSchema = z.object({
  analyzeDimensions: z.boolean(),
  convertToCbz: z.boolean(),
  emptyTrashAfterScan: z.boolean(),
  hashFiles: z.boolean(),
  hashKoreader: z.boolean(),
  hashPages: z.boolean(),
  importBarcodeIsbn: z.boolean(),
  importComicInfoBook: z.boolean(),
  importComicInfoCollection: z.boolean(),
  importComicInfoReadList: z.boolean(),
  importComicInfoSeries: z.boolean(),
  importComicInfoSeriesAppendVolume: z.boolean(),
  importEpubBook: z.boolean(),
  importEpubSeries: z.boolean(),
  importLocalArtwork: z.boolean(),
  importMylarSeries: z.boolean(),
  name: z.string().min(1),
  oneshotsDirectory: z.string().exactOptional(),
  repairExtensions: z.boolean(),
  root: z.string().min(1),
  scanCbx: z.boolean(),
  scanDirectoryExclusions: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  scanEpub: z.boolean(),
  scanForceModifiedTime: z.boolean(),
  scanInterval: z.enum(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
  scanOnStartup: z.boolean(),
  scanPdf: z.boolean(),
  seriesCover: z.enum(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
})

export type LibraryCreationDto = z.infer<typeof LibraryCreationDtoSchema>

export const LibraryDtoSchema = z.object({
  analyzeDimensions: z.boolean(),
  convertToCbz: z.boolean(),
  emptyTrashAfterScan: z.boolean(),
  hashFiles: z.boolean(),
  hashKoreader: z.boolean(),
  hashPages: z.boolean(),
  id: z.string(),
  importBarcodeIsbn: z.boolean(),
  importComicInfoBook: z.boolean(),
  importComicInfoCollection: z.boolean(),
  importComicInfoReadList: z.boolean(),
  importComicInfoSeries: z.boolean(),
  importComicInfoSeriesAppendVolume: z.boolean(),
  importEpubBook: z.boolean(),
  importEpubSeries: z.boolean(),
  importLocalArtwork: z.boolean(),
  importMylarSeries: z.boolean(),
  name: z.string(),
  oneshotsDirectory: z.string().exactOptional(),
  repairExtensions: z.boolean(),
  root: z.string(),
  scanCbx: z.boolean(),
  scanDirectoryExclusions: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  scanEpub: z.boolean(),
  scanForceModifiedTime: z.boolean(),
  scanInterval: z.enum(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
  scanOnStartup: z.boolean(),
  scanPdf: z.boolean(),
  seriesCover: z.enum(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
  unavailable: z.boolean(),
})

export type LibraryDto = z.infer<typeof LibraryDtoSchema>

export const LibraryUpdateDtoSchema = z
  .object({
    analyzeDimensions: z.boolean().exactOptional(),
    convertToCbz: z.boolean().exactOptional(),
    emptyTrashAfterScan: z.boolean().exactOptional(),
    hashFiles: z.boolean().exactOptional(),
    hashKoreader: z.boolean().exactOptional(),
    hashPages: z.boolean().exactOptional(),
    importBarcodeIsbn: z.boolean().exactOptional(),
    importComicInfoBook: z.boolean().exactOptional(),
    importComicInfoCollection: z.boolean().exactOptional(),
    importComicInfoReadList: z.boolean().exactOptional(),
    importComicInfoSeries: z.boolean().exactOptional(),
    importComicInfoSeriesAppendVolume: z.boolean().exactOptional(),
    importEpubBook: z.boolean().exactOptional(),
    importEpubSeries: z.boolean().exactOptional(),
    importLocalArtwork: z.boolean().exactOptional(),
    importMylarSeries: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    oneshotsDirectory: z.string().exactOptional(),
    repairExtensions: z.boolean().exactOptional(),
    root: z.string().exactOptional(),
    scanCbx: z.boolean().exactOptional(),
    scanDirectoryExclusions: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    scanEpub: z.boolean().exactOptional(),
    scanForceModifiedTime: z.boolean().exactOptional(),
    scanInterval: z
      .enum(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY'])
      .exactOptional(),
    scanOnStartup: z.boolean().exactOptional(),
    scanPdf: z.boolean().exactOptional(),
    seriesCover: z
      .enum(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST'])
      .exactOptional(),
  })
  .meta({ description: "Fields to update. You can omit fields you don't want to update." })

export type LibraryUpdateDto = z.infer<typeof LibraryUpdateDtoSchema>

export const LocationSchema = z.object({
  fragments: z.array(z.string()),
  position: z.int32().exactOptional(),
  progression: z.float32().exactOptional(),
  totalProgression: z.float32().exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const MediaTypeSchema = z.object({
  charset: z.string().exactOptional(),
  concrete: z.boolean().exactOptional(),
  parameters: z.record(z.string(), z.string()).exactOptional(),
  qualityValue: z.number().exactOptional(),
  subtype: z.string().exactOptional(),
  subtypeSuffix: z.string().exactOptional(),
  type: z.string().exactOptional(),
  wildcardSubtype: z.boolean().exactOptional(),
  wildcardType: z.boolean().exactOptional(),
})

export type MediaType = z.infer<typeof MediaTypeSchema>

export const OAuth2ClientDtoSchema = z.object({ name: z.string(), registrationId: z.string() })

export type OAuth2ClientDto = z.infer<typeof OAuth2ClientDtoSchema>

export const SortObjectSchema = z.object({
  empty: z.boolean().exactOptional(),
  sorted: z.boolean().exactOptional(),
  unsorted: z.boolean().exactOptional(),
})

export type SortObject = z.infer<typeof SortObjectSchema>

export const PageableObjectSchema = z.object({
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  pageNumber: z.int32().exactOptional(),
  pageSize: z.int32().exactOptional(),
  paged: z.boolean().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  unpaged: z.boolean().exactOptional(),
})

export type PageableObject = z.infer<typeof PageableObjectSchema>

export const PageAuthenticationActivityDtoSchema = z.object({
  content: z.array(AuthenticationActivityDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PageAuthenticationActivityDto = z.infer<typeof PageAuthenticationActivityDtoSchema>

export const PageAuthorDtoSchema = z.object({
  content: z.array(AuthorDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PageAuthorDto = z.infer<typeof PageAuthorDtoSchema>

export const PageBookDtoSchema = z.object({
  content: z.array(BookDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PageBookDto = z.infer<typeof PageBookDtoSchema>

export const PageCollectionDtoSchema = z.object({
  content: z.array(CollectionDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PageCollectionDto = z.infer<typeof PageCollectionDtoSchema>

export const PageDtoSchema = z.object({
  fileName: z.string(),
  height: z.int32().exactOptional(),
  mediaType: z.string(),
  number: z.int32(),
  size: z.string(),
  sizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  width: z.int32().exactOptional(),
})

export type PageDto = z.infer<typeof PageDtoSchema>

export const PageHashCreationDtoSchema = z.object({
  action: z.enum(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE']),
  hash: z.string().min(1),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PageHashCreationDto = z.infer<typeof PageHashCreationDtoSchema>

export const PageHashKnownDtoSchema = z.object({
  action: z.enum(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE']),
  created: z.iso.datetime({ offset: true }),
  deleteCount: z.int32(),
  hash: z.string(),
  lastModified: z.iso.datetime({ offset: true }),
  matchCount: z.int32(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PageHashKnownDto = z.infer<typeof PageHashKnownDtoSchema>

export const PageHashMatchDtoSchema = z.object({
  bookId: z.string(),
  fileName: z.string(),
  fileSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  mediaType: z.string(),
  pageNumber: z.int32(),
  url: z.string(),
})

export type PageHashMatchDto = z.infer<typeof PageHashMatchDtoSchema>

export const PageHashUnknownDtoSchema = z.object({
  hash: z.string(),
  matchCount: z.int32(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PageHashUnknownDto = z.infer<typeof PageHashUnknownDtoSchema>

export const PageHistoricalEventDtoSchema = z.object({
  content: z.array(HistoricalEventDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PageHistoricalEventDto = z.infer<typeof PageHistoricalEventDtoSchema>

export const PageIntegerSchema = z.object({
  content: z.array(z.int32()).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PageInteger = z.infer<typeof PageIntegerSchema>

export const PagePageHashKnownDtoSchema = z.object({
  content: z.array(PageHashKnownDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PagePageHashKnownDto = z.infer<typeof PagePageHashKnownDtoSchema>

export const PagePageHashMatchDtoSchema = z.object({
  content: z.array(PageHashMatchDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PagePageHashMatchDto = z.infer<typeof PagePageHashMatchDtoSchema>

export const PagePageHashUnknownDtoSchema = z.object({
  content: z.array(PageHashUnknownDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PagePageHashUnknownDto = z.infer<typeof PagePageHashUnknownDtoSchema>

export const ReadListDtoSchema = z.object({
  bookIds: z.array(z.string()),
  createdDate: z.iso.datetime({ offset: true }),
  filtered: z.boolean(),
  id: z.string(),
  lastModifiedDate: z.iso.datetime({ offset: true }),
  name: z.string(),
  ordered: z.boolean(),
  summary: z.string(),
})

export type ReadListDto = z.infer<typeof ReadListDtoSchema>

export const PageReadListDtoSchema = z.object({
  content: z.array(ReadListDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PageReadListDto = z.infer<typeof PageReadListDtoSchema>

export const PageResponseNotableEntityDtoSchema = z
  .object({
    content: z
      .array(NotableEntityDtoSchema)
      .meta({ description: 'List of items contained in the current page' }),
    first: z
      .boolean()
      .meta({ description: 'Indicates if the current page is the first page', examples: [true] }),
    last: z
      .boolean()
      .meta({ description: 'Indicates if the current page is the last page', examples: [false] }),
    page: z.int32().meta({ description: 'Zero-based page index (0..N)', examples: [0] }),
    size: z.int32().meta({ description: 'Number of items requested per page', examples: [20] }),
    totalElements: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of elements across all pages', examples: [105] }),
    totalPages: z.int32().meta({ description: 'Total number of calculated pages', examples: [6] }),
  })
  .meta({ description: 'Paginated API response container' })

export type PageResponseNotableEntityDto = z.infer<typeof PageResponseNotableEntityDtoSchema>

export const PageResponseStringSchema = z
  .object({
    content: z
      .array(z.string())
      .meta({ description: 'List of items contained in the current page' }),
    first: z
      .boolean()
      .meta({ description: 'Indicates if the current page is the first page', examples: [true] }),
    last: z
      .boolean()
      .meta({ description: 'Indicates if the current page is the last page', examples: [false] }),
    page: z.int32().meta({ description: 'Zero-based page index (0..N)', examples: [0] }),
    size: z.int32().meta({ description: 'Number of items requested per page', examples: [20] }),
    totalElements: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of elements across all pages', examples: [105] }),
    totalPages: z.int32().meta({ description: 'Total number of calculated pages', examples: [6] }),
  })
  .meta({ description: 'Paginated API response container' })

export type PageResponseString = z.infer<typeof PageResponseStringSchema>

export const SeriesMetadataDtoSchema = z.object({
  ageRating: z.int32().exactOptional(),
  ageRatingLock: z.boolean(),
  alternateTitles: z.array(AlternateTitleDtoSchema),
  alternateTitlesLock: z.boolean(),
  created: z.iso.datetime({ offset: true }),
  genres: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  genresLock: z.boolean(),
  language: z.string(),
  languageLock: z.boolean(),
  lastModified: z.iso.datetime({ offset: true }),
  links: z.array(WebLinkDtoSchema),
  linksLock: z.boolean(),
  publisher: z.string(),
  publisherLock: z.boolean(),
  readingDirection: z.string(),
  readingDirectionLock: z.boolean(),
  sharingLabels: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  sharingLabelsLock: z.boolean(),
  status: z.string(),
  statusLock: z.boolean(),
  summary: z.string(),
  summaryLock: z.boolean(),
  tags: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  tagsLock: z.boolean(),
  title: z.string(),
  titleLock: z.boolean(),
  titleSort: z.string(),
  titleSortLock: z.boolean(),
  totalBookCount: z.int32().exactOptional(),
  totalBookCountLock: z.boolean(),
})

export type SeriesMetadataDto = z.infer<typeof SeriesMetadataDtoSchema>

export const SeriesDtoSchema = z.object({
  booksCount: z.int32(),
  booksInProgressCount: z.int32(),
  booksMetadata: BookMetadataAggregationDtoSchema,
  booksReadCount: z.int32(),
  booksUnreadCount: z.int32(),
  created: z.iso.datetime({ offset: true }),
  deleted: z.boolean(),
  fileLastModified: z.iso.datetime({ offset: true }),
  id: z.string(),
  lastModified: z.iso.datetime({ offset: true }),
  libraryId: z.string(),
  metadata: SeriesMetadataDtoSchema,
  name: z.string(),
  oneshot: z.boolean(),
  url: z.string(),
})

export type SeriesDto = z.infer<typeof SeriesDtoSchema>

export const PageSeriesDtoSchema = z.object({
  content: z.array(SeriesDtoSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PageSeriesDto = z.infer<typeof PageSeriesDtoSchema>

export const PageStringSchema = z.object({
  content: z.array(z.string()).exactOptional(),
  empty: z.boolean().exactOptional(),
  first: z.boolean().exactOptional(),
  last: z.boolean().exactOptional(),
  number: z.int32().exactOptional(),
  numberOfElements: z.int32().exactOptional(),
  pageable: PageableObjectSchema.exactOptional(),
  size: z.int32().exactOptional(),
  sort: SortObjectSchema.exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z.int32().exactOptional(),
})

export type PageString = z.infer<typeof PageStringSchema>

export const PasswordUpdateDtoSchema = z.object({ password: z.string().min(1) })

export type PasswordUpdateDto = z.infer<typeof PasswordUpdateDtoSchema>

export const R2DeviceSchema = z.object({ id: z.string(), name: z.string() })

export type R2Device = z.infer<typeof R2DeviceSchema>

export const TextSchema = z.object({
  after: z.string().exactOptional(),
  before: z.string().exactOptional(),
  highlight: z.string().exactOptional(),
})

export type Text = z.infer<typeof TextSchema>

export const R2LocatorSchema = z.object({
  href: z.string(),
  koboSpan: z.string().exactOptional(),
  locations: LocationSchema.exactOptional(),
  text: TextSchema.exactOptional(),
  title: z.string().exactOptional(),
  type: z.string(),
})

export type R2Locator = z.infer<typeof R2LocatorSchema>

export const R2PositionsSchema = z.object({ positions: z.array(R2LocatorSchema), total: z.int32() })

export type R2Positions = z.infer<typeof R2PositionsSchema>

export const R2ProgressionSchema = z.object({
  device: R2DeviceSchema,
  locator: R2LocatorSchema,
  modified: z.iso.datetime({ offset: true }),
})

export type R2Progression = z.infer<typeof R2ProgressionSchema>

export const ReadListCreationDtoSchema = z.object({
  bookIds: z.array(z.string()).min(1),
  name: z.string().min(1),
  ordered: z.boolean(),
  summary: z.string(),
})

export type ReadListCreationDto = z.infer<typeof ReadListCreationDtoSchema>

export const ReadListMatchDtoSchema = z.object({ errorCode: z.string(), name: z.string() })

export type ReadListMatchDto = z.infer<typeof ReadListMatchDtoSchema>

export const ReadListRequestBookDtoSchema = z.object({
  number: z.string(),
  series: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export type ReadListRequestBookDto = z.infer<typeof ReadListRequestBookDtoSchema>

export const ReadListRequestBookMatchBookDtoSchema = z.object({
  bookId: z.string(),
  number: z.string(),
  title: z.string(),
})

export type ReadListRequestBookMatchBookDto = z.infer<typeof ReadListRequestBookMatchBookDtoSchema>

export const ReadListRequestBookMatchSeriesDtoSchema = z.object({
  releaseDate: z.iso.date().exactOptional(),
  seriesId: z.string(),
  title: z.string(),
})

export type ReadListRequestBookMatchSeriesDto = z.infer<
  typeof ReadListRequestBookMatchSeriesDtoSchema
>

export const ReadListRequestBookMatchDtoSchema = z.object({
  books: z.array(ReadListRequestBookMatchBookDtoSchema),
  series: ReadListRequestBookMatchSeriesDtoSchema,
})

export type ReadListRequestBookMatchDto = z.infer<typeof ReadListRequestBookMatchDtoSchema>

export const ReadListRequestBookMatchesDtoSchema = z.object({
  matches: z.array(ReadListRequestBookMatchDtoSchema),
  request: ReadListRequestBookDtoSchema,
})

export type ReadListRequestBookMatchesDto = z.infer<typeof ReadListRequestBookMatchesDtoSchema>

export const ReadListRequestMatchDtoSchema = z.object({
  errorCode: z.string(),
  readListMatch: ReadListMatchDtoSchema,
  requests: z.array(ReadListRequestBookMatchesDtoSchema),
})

export type ReadListRequestMatchDto = z.infer<typeof ReadListRequestMatchDtoSchema>

export const ReadListUpdateDtoSchema = z.object({
  bookIds: z.array(z.string()).exactOptional(),
  name: z.string().exactOptional(),
  ordered: z.boolean().exactOptional(),
  summary: z.string().exactOptional(),
})

export type ReadListUpdateDto = z.infer<typeof ReadListUpdateDtoSchema>

export const ReadProgressUpdateDtoSchema = z
  .object({ completed: z.boolean().exactOptional(), page: z.int32().exactOptional() })
  .meta({
    description:
      'page can be omitted if completed is set to true. completed can be omitted, and will be set accordingly depending on the page passed and the total number of pages in the book.',
  })

export type ReadProgressUpdateDto = z.infer<typeof ReadProgressUpdateDtoSchema>

export const ReleaseDtoSchema = z.object({
  description: z.string(),
  latest: z.boolean(),
  preRelease: z.boolean(),
  releaseDate: z.iso.datetime({ offset: true }),
  url: z.string(),
  version: z.string(),
})

export type ReleaseDto = z.infer<typeof ReleaseDtoSchema>

export const ScanRequestDtoSchema = z.object({ path: z.string() })

export type ScanRequestDto = z.infer<typeof ScanRequestDtoSchema>

export const SearchConditionAgeRatingSchema = z.object({
  ageRating: SearchOperatorNumericNullableIntegerSchema,
})

export type SearchConditionAgeRating = z.infer<typeof SearchConditionAgeRatingSchema>

export const SearchConditionCollectionIdSchema = z.object({
  collectionId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionCollectionId = z.infer<typeof SearchConditionCollectionIdSchema>

export const SearchConditionCompleteSchema = z.object({ complete: SearchOperatorBooleanSchema })

export type SearchConditionComplete = z.infer<typeof SearchConditionCompleteSchema>

export const SearchConditionTitleSortSchema = z.object({ titleSort: SearchOperatorStringSchema })

export type SearchConditionTitleSort = z.infer<typeof SearchConditionTitleSortSchema>

export const SearchConditionSharingLabelSchema = z.object({
  sharingLabel: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionSharingLabel = z.infer<typeof SearchConditionSharingLabelSchema>

export const SearchConditionPublisherSchema = z.object({
  publisher: SearchOperatorEqualityStringSchema,
})

export type SearchConditionPublisher = z.infer<typeof SearchConditionPublisherSchema>

export const SearchConditionLanguageSchema = z.object({
  language: SearchOperatorEqualityStringSchema,
})

export type SearchConditionLanguage = z.infer<typeof SearchConditionLanguageSchema>

export const SearchConditionGenreSchema = z.object({
  genre: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionGenre = z.infer<typeof SearchConditionGenreSchema>

export const SearchConditionSeriesStatusSchema = z.object({
  seriesStatus: SearchOperatorEqualityStatusSchema,
})

export type SearchConditionSeriesStatus = z.infer<typeof SearchConditionSeriesStatusSchema>

type SearchConditionAllOfSeriesType = { allOf: z.infer<typeof SearchConditionSeriesSchema>[] }

export const SearchConditionAllOfSeriesSchema: z.ZodType<SearchConditionAllOfSeriesType> = z.object(
  { allOf: z.array(z.lazy(() => SearchConditionSeriesSchema)) },
)

export type SearchConditionAllOfSeries = z.infer<typeof SearchConditionAllOfSeriesSchema>

type SearchConditionSeriesType =
  | z.infer<typeof SearchConditionAnyOfSeriesSchema>
  | z.infer<typeof SearchConditionAllOfSeriesSchema>
  | z.infer<typeof SearchConditionLibraryIdSchema>
  | z.infer<typeof SearchConditionCollectionIdSchema>
  | z.infer<typeof SearchConditionDeletedSchema>
  | z.infer<typeof SearchConditionCompleteSchema>
  | z.infer<typeof SearchConditionOneShotSchema>
  | z.infer<typeof SearchConditionTitleSchema>
  | z.infer<typeof SearchConditionTitleSortSchema>
  | z.infer<typeof SearchConditionReleaseDateSchema>
  | z.infer<typeof SearchConditionTagSchema>
  | z.infer<typeof SearchConditionSharingLabelSchema>
  | z.infer<typeof SearchConditionPublisherSchema>
  | z.infer<typeof SearchConditionLanguageSchema>
  | z.infer<typeof SearchConditionGenreSchema>
  | z.infer<typeof SearchConditionAgeRatingSchema>
  | z.infer<typeof SearchConditionReadStatusSchema>
  | z.infer<typeof SearchConditionSeriesStatusSchema>
  | z.infer<typeof SearchConditionAuthorSchema>
  | z.infer<typeof SearchConditionNotableEntitySchema>

export const SearchConditionSeriesSchema: z.ZodType<SearchConditionSeriesType> = z.xor([
  z.lazy(() => SearchConditionAnyOfSeriesSchema),
  z.lazy(() => SearchConditionAllOfSeriesSchema),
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

export type SearchConditionSeries = z.infer<typeof SearchConditionSeriesSchema>

type SearchConditionAnyOfSeriesType = { anyOf: z.infer<typeof SearchConditionSeriesSchema>[] }

export const SearchConditionAnyOfSeriesSchema: z.ZodType<SearchConditionAnyOfSeriesType> = z.object(
  { anyOf: z.array(z.lazy(() => SearchConditionSeriesSchema)) },
)

export type SearchConditionAnyOfSeries = z.infer<typeof SearchConditionAnyOfSeriesSchema>

export const SeriesMetadataUpdateDtoSchema = z
  .object({
    ageRating: z.int32().exactOptional(),
    ageRatingLock: z.boolean().exactOptional(),
    alternateTitles: z.array(AlternateTitleUpdateDtoSchema).exactOptional(),
    alternateTitlesLock: z.boolean().exactOptional(),
    genres: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    genresLock: z.boolean().exactOptional(),
    language: z.string().exactOptional(),
    languageLock: z.boolean().exactOptional(),
    links: z.array(WebLinkUpdateDtoSchema).exactOptional(),
    linksLock: z.boolean().exactOptional(),
    publisher: z.string().exactOptional(),
    publisherLock: z.boolean().exactOptional(),
    readingDirection: z
      .enum(['LEFT_TO_RIGHT', 'RIGHT_TO_LEFT', 'VERTICAL', 'WEBTOON'])
      .exactOptional(),
    readingDirectionLock: z.boolean().exactOptional(),
    sharingLabels: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    sharingLabelsLock: z.boolean().exactOptional(),
    status: z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS']).exactOptional(),
    statusLock: z.boolean().exactOptional(),
    summary: z.string().exactOptional(),
    summaryLock: z.boolean().exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    tagsLock: z.boolean().exactOptional(),
    title: z.string().exactOptional(),
    titleLock: z.boolean().exactOptional(),
    titleSort: z.string().exactOptional(),
    titleSortLock: z.boolean().exactOptional(),
    totalBookCount: z.int32().exactOptional(),
    totalBookCountLock: z.boolean().exactOptional(),
  })
  .meta({
    description:
      "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
  })

export type SeriesMetadataUpdateDto = z.infer<typeof SeriesMetadataUpdateDtoSchema>

export const SeriesSearchSchema = z.object({
  condition: SearchConditionSeriesSchema.exactOptional(),
  fullTextSearch: z.string().exactOptional(),
})

export type SeriesSearch = z.infer<typeof SeriesSearchSchema>

export const SettingMultiSourceIntegerSchema = z.object({
  configurationSource: z.int32().exactOptional(),
  databaseSource: z.int32().exactOptional(),
  effectiveValue: z.int32().exactOptional(),
})

export type SettingMultiSourceInteger = z.infer<typeof SettingMultiSourceIntegerSchema>

export const SettingMultiSourceStringSchema = z.object({
  configurationSource: z.string().exactOptional(),
  databaseSource: z.string().exactOptional(),
  effectiveValue: z.string().exactOptional(),
})

export type SettingMultiSourceString = z.infer<typeof SettingMultiSourceStringSchema>

export const SettingsDtoSchema = z.object({
  deleteEmptyCollections: z.boolean().exactOptional(),
  deleteEmptyReadLists: z.boolean().exactOptional(),
  kepubifyPath: SettingMultiSourceStringSchema.exactOptional(),
  koboPort: z.int32().exactOptional(),
  koboProxy: z.boolean().exactOptional(),
  maxUploadFileSizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  nextUiAsDefault: z.boolean().exactOptional(),
  rememberMeDurationDays: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  serverContextPath: SettingMultiSourceStringSchema.exactOptional(),
  serverPort: SettingMultiSourceIntegerSchema.exactOptional(),
  taskPoolSize: z.int32().exactOptional(),
  thumbnailSize: z.enum(['DEFAULT', 'MEDIUM', 'LARGE', 'XLARGE']).exactOptional(),
})

export type SettingsDto = z.infer<typeof SettingsDtoSchema>

export const SettingsUpdateDtoSchema = z
  .object({
    deleteEmptyCollections: z.boolean().exactOptional(),
    deleteEmptyReadLists: z.boolean().exactOptional(),
    kepubifyPath: z
      .string()
      .meta({ description: 'Will be removed in a future version', deprecated: true })
      .exactOptional(),
    koboPort: z.int32().max(65535).exactOptional(),
    koboProxy: z.boolean().exactOptional(),
    nextUiAsDefault: z.boolean().exactOptional(),
    rememberMeDurationDays: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    renewRememberMeKey: z.boolean().exactOptional(),
    serverContextPath: z
      .string()
      .regex(/^\/[\w-\/]*[a-zA-Z0-9]$/)
      .exactOptional(),
    serverPort: z.int32().max(65535).exactOptional(),
    taskPoolSize: z.int32().exactOptional(),
    thumbnailSize: z.enum(['DEFAULT', 'MEDIUM', 'LARGE', 'XLARGE']).exactOptional(),
  })
  .meta({ description: "Fields to update. You can omit fields you don't want to update." })

export type SettingsUpdateDto = z.infer<typeof SettingsUpdateDtoSchema>

export const SharedLibrariesUpdateDtoSchema = z.object({
  all: z.boolean(),
  libraryIds: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export type SharedLibrariesUpdateDto = z.infer<typeof SharedLibrariesUpdateDtoSchema>

export const StreamingResponseBodySchema = z.any()

export type StreamingResponseBody = z.infer<typeof StreamingResponseBodySchema>

export const TachiyomiReadProgressDtoSchema = z.object({
  booksCount: z.int32(),
  booksInProgressCount: z.int32(),
  booksReadCount: z.int32(),
  booksUnreadCount: z.int32(),
  lastReadContinuousIndex: z.int32(),
})

export type TachiyomiReadProgressDto = z.infer<typeof TachiyomiReadProgressDtoSchema>

export const TachiyomiReadProgressUpdateDtoSchema = z.object({ lastBookRead: z.int32() })

export type TachiyomiReadProgressUpdateDto = z.infer<typeof TachiyomiReadProgressUpdateDtoSchema>

export const TachiyomiReadProgressUpdateV2DtoSchema = z.object({
  lastBookNumberSortRead: z.float32(),
})

export type TachiyomiReadProgressUpdateV2Dto = z.infer<
  typeof TachiyomiReadProgressUpdateV2DtoSchema
>

export const TachiyomiReadProgressV2DtoSchema = z.object({
  booksCount: z.int32(),
  booksInProgressCount: z.int32(),
  booksReadCount: z.int32(),
  booksUnreadCount: z.int32(),
  lastReadContinuousNumberSort: z.float32(),
  maxNumberSort: z.float32(),
})

export type TachiyomiReadProgressV2Dto = z.infer<typeof TachiyomiReadProgressV2DtoSchema>

export const ThumbnailBookDtoSchema = z.object({
  bookId: z.string(),
  fileSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  height: z.int32(),
  id: z.string(),
  mediaType: z.string(),
  selected: z.boolean(),
  type: z.string(),
  width: z.int32(),
})

export type ThumbnailBookDto = z.infer<typeof ThumbnailBookDtoSchema>

export const ThumbnailReadListDtoSchema = z.object({
  fileSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  height: z.int32(),
  id: z.string(),
  mediaType: z.string(),
  readListId: z.string(),
  selected: z.boolean(),
  type: z.string(),
  width: z.int32(),
})

export type ThumbnailReadListDto = z.infer<typeof ThumbnailReadListDtoSchema>

export const ThumbnailSeriesCollectionDtoSchema = z.object({
  collectionId: z.string(),
  fileSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  height: z.int32(),
  id: z.string(),
  mediaType: z.string(),
  selected: z.boolean(),
  type: z.string(),
  width: z.int32(),
})

export type ThumbnailSeriesCollectionDto = z.infer<typeof ThumbnailSeriesCollectionDtoSchema>

export const ThumbnailSeriesDtoSchema = z.object({
  fileSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  height: z.int32(),
  id: z.string(),
  mediaType: z.string(),
  selected: z.boolean(),
  seriesId: z.string(),
  type: z.string(),
  width: z.int32(),
})

export type ThumbnailSeriesDto = z.infer<typeof ThumbnailSeriesDtoSchema>

export const TransientBookDtoSchema = z.object({
  comment: z.string(),
  fileLastModified: z.iso.datetime({ offset: true }),
  files: z.array(z.string()),
  id: z.string(),
  mediaType: z.string(),
  name: z.string(),
  number: z.float32().exactOptional(),
  pages: z.array(PageDtoSchema),
  seriesId: z.string().exactOptional(),
  size: z.string(),
  sizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  status: z.string(),
  url: z.string(),
})

export type TransientBookDto = z.infer<typeof TransientBookDtoSchema>

export const UserCreationDtoSchema = z.object({
  ageRestriction: AgeRestrictionUpdateDtoSchema.exactOptional(),
  email: z.string(),
  labelsAllow: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  labelsExclude: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  password: z.string().min(1),
  roles: z.array(z.string()),
  sharedLibraries: SharedLibrariesUpdateDtoSchema.exactOptional(),
})

export type UserCreationDto = z.infer<typeof UserCreationDtoSchema>

export const UserDtoSchema = z.object({
  ageRestriction: AgeRestrictionDtoSchema.exactOptional(),
  email: z.string(),
  id: z.string(),
  labelsAllow: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  labelsExclude: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  roles: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  sharedAllLibraries: z.boolean(),
  sharedLibrariesIds: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export type UserDto = z.infer<typeof UserDtoSchema>

export const UserUpdateDtoSchema = z.object({
  ageRestriction: AgeRestrictionUpdateDtoSchema.exactOptional(),
  labelsAllow: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  labelsExclude: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  roles: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  sharedLibraries: SharedLibrariesUpdateDtoSchema.exactOptional(),
})

export type UserUpdateDto = z.infer<typeof UserUpdateDtoSchema>

export const ViolationSchema = z.object({
  fieldName: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type Violation = z.infer<typeof ViolationSchema>

export const ValidationErrorResponseSchema = z.object({ violations: z.array(ViolationSchema) })

export type ValidationErrorResponse = z.infer<typeof ValidationErrorResponseSchema>

export const WPLinkDtoSchema = z.object({
  height: z.int32().exactOptional(),
  href: z.string().exactOptional(),
  properties: z.record(z.string(), z.record(z.string(), z.any())),
  rel: z.string().exactOptional(),
  templated: z.boolean().exactOptional(),
  title: z.string().exactOptional(),
  type: z.string().exactOptional(),
  width: z.int32().exactOptional(),
})

export type WPLinkDto = z.infer<typeof WPLinkDtoSchema>

export const WPContributorDtoSchema = z.object({
  links: z.array(WPLinkDtoSchema),
  name: z.string(),
  position: z.float32().exactOptional(),
})

export type WPContributorDto = z.infer<typeof WPContributorDtoSchema>

export const WPBelongsToDtoSchema = z.object({
  collection: z.array(WPContributorDtoSchema),
  series: z.array(WPContributorDtoSchema),
})

export type WPBelongsToDto = z.infer<typeof WPBelongsToDtoSchema>

export const WPMetadataDtoSchema = z.object({
  artist: z.array(z.string()),
  author: z.array(z.string()),
  belongsTo: WPBelongsToDtoSchema.exactOptional(),
  colorist: z.array(z.string()),
  conformsTo: z.string().exactOptional(),
  contributor: z.array(z.string()),
  description: z.string().exactOptional(),
  editor: z.array(z.string()),
  identifier: z.string().exactOptional(),
  illustrator: z.array(z.string()),
  inker: z.array(z.string()),
  language: z.string().exactOptional(),
  letterer: z.array(z.string()),
  modified: z.iso.datetime({ offset: true }).exactOptional(),
  numberOfPages: z.int32().exactOptional(),
  penciler: z.array(z.string()),
  published: z.iso.date().exactOptional(),
  publisher: z.array(z.string()),
  readingProgression: z.enum(['rtl', 'ltr', 'ttb', 'btt', 'auto']).exactOptional(),
  rendition: z.record(z.string(), z.any()),
  sortAs: z.string().exactOptional(),
  subject: z.array(z.string()),
  subtitle: z.string().exactOptional(),
  title: z.string(),
  translator: z.array(z.string()),
  type: z.string().exactOptional(),
})

export type WPMetadataDto = z.infer<typeof WPMetadataDtoSchema>

export const WPPublicationDtoSchema = z.object({
  context: z.string().exactOptional(),
  images: z.array(WPLinkDtoSchema),
  landmarks: z.array(WPLinkDtoSchema),
  links: z.array(WPLinkDtoSchema),
  metadata: WPMetadataDtoSchema,
  pageList: z.array(WPLinkDtoSchema),
  readingOrder: z.array(WPLinkDtoSchema),
  resources: z.array(WPLinkDtoSchema),
  toc: z.array(WPLinkDtoSchema),
})

export type WPPublicationDto = z.infer<typeof WPPublicationDtoSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getActuatorInfoHandler = defineHandler({ response: z.any() })

export const getApiLogoutHandler = defineHandler({})

export const postApiLogoutHandler = defineHandler({})

export const getApiV1AgeRatingsHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z.string().exactOptional(),
  }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const getApiV1AnnouncementsHandler = defineHandler({ response: JsonFeedDtoSchema })

export const putApiV1AnnouncementsHandler = defineHandler({
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const getApiV1AuthorsHandler = defineHandler({
  query: z.object({
    search: z.string().default('').exactOptional(),
    library_id: z.string().exactOptional(),
    collection_id: z.string().exactOptional(),
    series_id: z.string().exactOptional(),
  }),
  response: z.array(AuthorDtoSchema),
})

export const getApiV1AuthorsNamesHandler = defineHandler({
  query: z.object({ search: z.string().default('').exactOptional() }),
  response: z.array(z.string()),
})

export const getApiV1AuthorsRolesHandler = defineHandler({ response: z.array(z.string()) })

export const getApiV1BooksHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    media_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
      )
      .exactOptional(),
    read_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
      )
      .exactOptional(),
    released_after: z.iso.date().exactOptional(),
    tag: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageBookDtoSchema,
})

export const getApiV1BooksDuplicatesHandler = defineHandler({
  query: z.object({
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageBookDtoSchema,
})

export const postApiV1BooksImportHandler = defineHandler({ json: BookImportBatchDtoSchema })

export const getApiV1BooksLatestHandler = defineHandler({
  query: z.object({
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageBookDtoSchema,
})

export const postApiV1BooksListHandler = defineHandler({
  query: z.object({
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: BookSearchSchema,
  response: PageBookDtoSchema,
})

export const patchApiV1BooksMetadataHandler = defineHandler({
  json: z
    .record(z.string(), BookMetadataUpdateDtoSchema)
    .meta({
      description:
        "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
    }),
})

export const getApiV1BooksOndeckHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageBookDtoSchema,
})

export const putApiV1BooksThumbnailsHandler = defineHandler({
  query: z.object({ for_bigger_result_only: z.stringbool().exactOptional() }),
})

export const getApiV1BooksBookIdHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: BookDtoSchema,
})

export const postApiV1BooksBookIdAnalyzeHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
})

export const getApiV1BooksBookIdFileHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: StreamingResponseBodySchema,
})

export const deleteApiV1BooksBookIdFileHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
})

export const getApiV1BooksBookIdFileHandler2 = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: StreamingResponseBodySchema,
})

export const getApiV1BooksBookIdManifestHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: WPPublicationDtoSchema,
})

export const getApiV1BooksBookIdManifestDivinaHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: WPPublicationDtoSchema,
})

export const getApiV1BooksBookIdManifestEpubHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: WPPublicationDtoSchema,
})

export const getApiV1BooksBookIdManifestPdfHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: WPPublicationDtoSchema,
})

export const patchApiV1BooksBookIdMetadataHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  json: BookMetadataUpdateDtoSchema,
})

export const postApiV1BooksBookIdMetadataRefreshHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
})

export const getApiV1BooksBookIdNextHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: BookDtoSchema,
})

export const getApiV1BooksBookIdPagesHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: z.array(PageDtoSchema),
})

export const getApiV1BooksBookIdPagesPageNumberHandler = defineHandler({
  param: z.object({
    bookId: z.string(),
    pageNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    convert: z.enum(['jpeg', 'png']).exactOptional(),
    zero_based: z.stringbool().default(false).exactOptional(),
    contentNegotiation: z.stringbool().default(true).exactOptional(),
  }),
  header: z.object({
    accept: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            charset: z.string().exactOptional(),
            concrete: z.stringbool().exactOptional(),
            parameters: z.record(z.string(), z.string()).exactOptional(),
            qualityValue: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            subtype: z.string().exactOptional(),
            subtypeSuffix: z.string().exactOptional(),
            type: z.string().exactOptional(),
            wildcardSubtype: z.stringbool().exactOptional(),
            wildcardType: z.stringbool().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
})

export const getApiV1BooksBookIdPagesPageNumberRawHandler = defineHandler({
  param: z.object({
    bookId: z.string(),
    pageNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getApiV1BooksBookIdPagesPageNumberThumbnailHandler = defineHandler({
  param: z.object({
    bookId: z.string(),
    pageNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiV1BooksBookIdPositionsHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: R2PositionsSchema,
})

export const getApiV1BooksBookIdPreviousHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: BookDtoSchema,
})

export const getApiV1BooksBookIdProgressionHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: R2ProgressionSchema,
})

export const putApiV1BooksBookIdProgressionHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  json: R2ProgressionSchema,
})

export const deleteApiV1BooksBookIdReadProgressHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
})

export const patchApiV1BooksBookIdReadProgressHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  json: ReadProgressUpdateDtoSchema,
})

export const getApiV1BooksBookIdReadlistsHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: z.array(ReadListDtoSchema),
})

export const getApiV1BooksBookIdResourceResourceHandler = defineHandler({
  param: z.object({ bookId: z.string(), resource: z.string() }),
  response: z.string(),
})

export const getApiV1BooksBookIdThumbnailHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
})

export const getApiV1BooksBookIdThumbnailsHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  response: z.array(ThumbnailBookDtoSchema),
})

export const postApiV1BooksBookIdThumbnailsHandler = defineHandler({
  param: z.object({ bookId: z.string() }),
  query: z.object({ selected: z.stringbool().exactOptional() }),
  form: z.object({ file: z.file() }),
  response: ThumbnailBookDtoSchema,
})

export const getApiV1BooksBookIdThumbnailsThumbnailIdHandler = defineHandler({
  param: z.object({ bookId: z.string(), thumbnailId: z.string() }),
})

export const deleteApiV1BooksBookIdThumbnailsThumbnailIdHandler = defineHandler({
  param: z.object({ bookId: z.string(), thumbnailId: z.string() }),
})

export const putApiV1BooksBookIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: z.object({ bookId: z.string(), thumbnailId: z.string() }),
})

export const getApiV1ClaimHandler = defineHandler({ response: ClaimStatusSchema })

export const postApiV1ClaimHandler = defineHandler({
  header: z.object({ 'x-komga-email': z.string(), 'x-komga-password': z.string().min(1) }),
  response: UserDtoSchema,
})

export const deleteApiV1ClientSettingsGlobalHandler = defineHandler({
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const patchApiV1ClientSettingsGlobalHandler = defineHandler({
  json: z.record(z.string(), ClientSettingGlobalUpdateDtoSchema),
})

export const getApiV1ClientSettingsGlobalListHandler = defineHandler({
  response: z.record(z.string(), ClientSettingDtoSchema),
})

export const deleteApiV1ClientSettingsUserHandler = defineHandler({
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const patchApiV1ClientSettingsUserHandler = defineHandler({
  json: z.record(z.string(), ClientSettingUserUpdateDtoSchema),
})

export const getApiV1ClientSettingsUserListHandler = defineHandler({
  response: z.record(z.string(), ClientSettingDtoSchema),
})

export const getApiV1CollectionsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageCollectionDtoSchema,
})

export const postApiV1CollectionsHandler = defineHandler({
  json: CollectionCreationDtoSchema,
  response: CollectionDtoSchema,
})

export const getApiV1CollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CollectionDtoSchema,
})

export const deleteApiV1CollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchApiV1CollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CollectionUpdateDtoSchema,
})

export const getApiV1CollectionsIdSeriesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
      )
      .exactOptional(),
    read_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
      )
      .exactOptional(),
    publisher: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    language: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    genre: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tag: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    age_rating: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    release_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    complete: z.stringbool().exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    author: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageSeriesDtoSchema,
})

export const getApiV1CollectionsIdThumbnailHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getApiV1CollectionsIdThumbnailsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(ThumbnailSeriesCollectionDtoSchema),
})

export const postApiV1CollectionsIdThumbnailsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ selected: z.stringbool().exactOptional() }),
  form: z.object({ file: z.file() }),
  response: ThumbnailSeriesCollectionDtoSchema,
})

export const getApiV1CollectionsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: z.object({ id: z.string(), thumbnailId: z.string() }),
})

export const deleteApiV1CollectionsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: z.object({ id: z.string(), thumbnailId: z.string() }),
})

export const putApiV1CollectionsIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: z.object({ id: z.string(), thumbnailId: z.string() }),
})

export const postApiV1FilesystemHandler = defineHandler({
  json: DirectoryRequestDtoSchema,
  response: DirectoryListingDtoSchema,
})

export const getApiV1FontsFamiliesHandler = defineHandler({
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const getApiV1FontsResourceFontFamilyCssHandler = defineHandler({
  param: z.object({ fontFamily: z.string() }),
  response: z.file(),
})

export const getApiV1FontsResourceFontFamilyFontFileHandler = defineHandler({
  param: z.object({ fontFamily: z.string(), fontFile: z.string() }),
  response: z.file(),
})

export const getApiV1GenresHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z.string().exactOptional(),
  }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const getApiV1HistoryHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageHistoricalEventDtoSchema,
})

export const getApiV1LanguagesHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z.string().exactOptional(),
  }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const getApiV1LibrariesHandler = defineHandler({ response: z.array(LibraryDtoSchema) })

export const postApiV1LibrariesHandler = defineHandler({
  json: LibraryCreationDtoSchema,
  response: LibraryDtoSchema,
})

export const getApiV1LibrariesLibraryIdHandler = defineHandler({
  param: z.object({ libraryId: z.string() }),
  response: LibraryDtoSchema,
})

export const putApiV1LibrariesLibraryIdHandler = defineHandler({
  param: z.object({ libraryId: z.string() }),
  json: LibraryUpdateDtoSchema,
})

export const deleteApiV1LibrariesLibraryIdHandler = defineHandler({
  param: z.object({ libraryId: z.string() }),
})

export const patchApiV1LibrariesLibraryIdHandler = defineHandler({
  param: z.object({ libraryId: z.string() }),
  json: LibraryUpdateDtoSchema,
})

export const postApiV1LibrariesLibraryIdAnalyzeHandler = defineHandler({
  param: z.object({ libraryId: z.string() }),
})

export const postApiV1LibrariesLibraryIdEmptyTrashHandler = defineHandler({
  param: z.object({ libraryId: z.string() }),
})

export const postApiV1LibrariesLibraryIdMetadataRefreshHandler = defineHandler({
  param: z.object({ libraryId: z.string() }),
})

export const postApiV1LibrariesLibraryIdScanHandler = defineHandler({
  param: z.object({ libraryId: z.string() }),
  query: z.object({ deep: z.stringbool().exactOptional() }),
})

export const getApiV1LoginSetCookieHandler = defineHandler({})

export const getApiV1Oauth2ProvidersHandler = defineHandler({
  response: z.array(OAuth2ClientDtoSchema),
})

export const getApiV1PageHashesHandler = defineHandler({
  query: z.object({
    action: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PagePageHashKnownDtoSchema,
})

export const putApiV1PageHashesHandler = defineHandler({ json: PageHashCreationDtoSchema })

export const getApiV1PageHashesUnknownHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PagePageHashUnknownDtoSchema,
})

export const getApiV1PageHashesUnknownPageHashThumbnailHandler = defineHandler({
  param: z.object({ pageHash: z.string() }),
  query: z.object({
    resize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})

export const getApiV1PageHashesPageHashHandler = defineHandler({
  param: z.object({ pageHash: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PagePageHashMatchDtoSchema,
})

export const postApiV1PageHashesPageHashDeleteAllHandler = defineHandler({
  param: z.object({ pageHash: z.string() }),
})

export const postApiV1PageHashesPageHashDeleteMatchHandler = defineHandler({
  param: z.object({ pageHash: z.string() }),
  json: PageHashMatchDtoSchema,
})

export const getApiV1PageHashesPageHashThumbnailHandler = defineHandler({
  param: z.object({ pageHash: z.string() }),
})

export const getApiV1PublishersHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z.string().exactOptional(),
  }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const getApiV1ReadlistsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageReadListDtoSchema,
})

export const postApiV1ReadlistsHandler = defineHandler({
  json: ReadListCreationDtoSchema,
  response: ReadListDtoSchema,
})

export const postApiV1ReadlistsMatchComicrackHandler = defineHandler({
  form: z.object({ file: z.file() }),
  response: ReadListRequestMatchDtoSchema,
})

export const getApiV1ReadlistsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ReadListDtoSchema,
})

export const deleteApiV1ReadlistsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchApiV1ReadlistsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ReadListUpdateDtoSchema,
})

export const getApiV1ReadlistsIdBooksHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    read_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
      )
      .exactOptional(),
    tag: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    media_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
      )
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    author: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageBookDtoSchema,
})

export const getApiV1ReadlistsIdBooksBookIdNextHandler = defineHandler({
  param: z.object({ id: z.string(), bookId: z.string() }),
  response: BookDtoSchema,
})

export const getApiV1ReadlistsIdBooksBookIdPreviousHandler = defineHandler({
  param: z.object({ id: z.string(), bookId: z.string() }),
  response: BookDtoSchema,
})

export const getApiV1ReadlistsIdFileHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StreamingResponseBodySchema,
})

export const getApiV1ReadlistsIdReadProgressTachiyomiHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TachiyomiReadProgressDtoSchema,
})

export const putApiV1ReadlistsIdReadProgressTachiyomiHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: TachiyomiReadProgressUpdateDtoSchema,
})

export const getApiV1ReadlistsIdThumbnailHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getApiV1ReadlistsIdThumbnailsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(ThumbnailReadListDtoSchema),
})

export const postApiV1ReadlistsIdThumbnailsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ selected: z.stringbool().exactOptional() }),
  form: z.object({ file: z.file() }),
  response: ThumbnailReadListDtoSchema,
})

export const getApiV1ReadlistsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: z.object({ id: z.string(), thumbnailId: z.string() }),
})

export const deleteApiV1ReadlistsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: z.object({ id: z.string(), thumbnailId: z.string() }),
})

export const putApiV1ReadlistsIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: z.object({ id: z.string(), thumbnailId: z.string() }),
})

export const getApiV1ReleasesHandler = defineHandler({ response: z.array(ReleaseDtoSchema) })

export const getApiV1SeriesHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
      )
      .exactOptional(),
    read_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
      )
      .exactOptional(),
    publisher: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    language: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    genre: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tag: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    age_rating: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    release_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sharing_label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    complete: z.stringbool().exactOptional(),
    oneshot: z.stringbool().exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    search_regex: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    author: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageSeriesDtoSchema,
})

export const getApiV1SeriesAlphabeticalGroupsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
      )
      .exactOptional(),
    read_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
      )
      .exactOptional(),
    publisher: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    language: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    genre: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tag: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    age_rating: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    release_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sharing_label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    complete: z.stringbool().exactOptional(),
    oneshot: z.stringbool().exactOptional(),
    search_regex: z.string().exactOptional(),
    author: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(GroupCountDtoSchema),
})

export const getApiV1SeriesLatestHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    oneshot: z.stringbool().exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageSeriesDtoSchema,
})

export const postApiV1SeriesListHandler = defineHandler({
  query: z.object({
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: SeriesSearchSchema,
  response: PageSeriesDtoSchema,
})

export const postApiV1SeriesListAlphabeticalGroupsHandler = defineHandler({
  json: SeriesSearchSchema,
  response: z.array(GroupCountDtoSchema),
})

export const getApiV1SeriesNewHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    oneshot: z.stringbool().exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageSeriesDtoSchema,
})

export const getApiV1SeriesReleaseDatesHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z.string().exactOptional(),
  }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const getApiV1SeriesUpdatedHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    oneshot: z.stringbool().exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageSeriesDtoSchema,
})

export const getApiV1SeriesSeriesIdHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
  response: SeriesDtoSchema,
})

export const postApiV1SeriesSeriesIdAnalyzeHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
})

export const getApiV1SeriesSeriesIdBooksHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
  query: z.object({
    media_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
      )
      .exactOptional(),
    read_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
      )
      .exactOptional(),
    tag: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    deleted: z.stringbool().exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    author: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageBookDtoSchema,
})

export const getApiV1SeriesSeriesIdCollectionsHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
  response: z.array(CollectionDtoSchema),
})

export const getApiV1SeriesSeriesIdFileHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
  response: StreamingResponseBodySchema,
})

export const deleteApiV1SeriesSeriesIdFileHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
})

export const patchApiV1SeriesSeriesIdMetadataHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
  json: SeriesMetadataUpdateDtoSchema,
})

export const postApiV1SeriesSeriesIdMetadataRefreshHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
})

export const postApiV1SeriesSeriesIdReadProgressHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
})

export const deleteApiV1SeriesSeriesIdReadProgressHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
})

export const getApiV1SeriesSeriesIdThumbnailHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
})

export const getApiV1SeriesSeriesIdThumbnailsHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
  response: z.array(ThumbnailSeriesDtoSchema),
})

export const postApiV1SeriesSeriesIdThumbnailsHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
  query: z.object({ selected: z.stringbool().exactOptional() }),
  form: z.object({ file: z.file() }),
  response: ThumbnailSeriesDtoSchema,
})

export const getApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler = defineHandler({
  param: z.object({ seriesId: z.string(), thumbnailId: z.string() }),
})

export const deleteApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler = defineHandler({
  param: z.object({ seriesId: z.string(), thumbnailId: z.string() }),
})

export const putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: z.object({ seriesId: z.string(), thumbnailId: z.string() }),
})

export const getApiV1SettingsHandler = defineHandler({ response: SettingsDtoSchema })

export const patchApiV1SettingsHandler = defineHandler({ json: SettingsUpdateDtoSchema })

export const getApiV1SharingLabelsHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z.string().exactOptional(),
  }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const deleteApiV1SyncpointsMeHandler = defineHandler({
  query: z.object({
    key_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getApiV1TagsHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z.string().exactOptional(),
  }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const getApiV1TagsBookHandler = defineHandler({
  query: z.object({
    series_id: z.string().exactOptional(),
    readlist_id: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const getApiV1TagsSeriesHandler = defineHandler({
  query: z.object({
    library_id: z.string().exactOptional(),
    collection_id: z.string().exactOptional(),
  }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const deleteApiV1TasksHandler = defineHandler({ response: z.int32() })

export const postApiV1TransientBooksHandler = defineHandler({
  json: ScanRequestDtoSchema,
  response: z.array(TransientBookDtoSchema),
})

export const postApiV1TransientBooksIdAnalyzeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TransientBookDtoSchema,
})

export const getApiV1TransientBooksIdPagesPageNumberHandler = defineHandler({
  param: z.object({
    id: z.string(),
    pageNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getApiV2AgeRatingsHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageIntegerSchema,
})

export const getApiV2AuthorsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    role: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    series_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    readlist_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageAuthorDtoSchema,
})

export const getApiV2AuthorsNamesHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    role: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    series_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    readlist_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageStringSchema,
})

export const getApiV2AuthorsRolesHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    series_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    readlist_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageStringSchema,
})

export const getApiV2GenresHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageStringSchema,
})

export const getApiV2LanguagesHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageStringSchema,
})

export const getApiV2PublishersHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageStringSchema,
})

export const getApiV2SeriesReleaseYearsHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageStringSchema,
})

export const getApiV2SeriesSeriesIdReadProgressTachiyomiHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
  response: TachiyomiReadProgressV2DtoSchema,
})

export const putApiV2SeriesSeriesIdReadProgressTachiyomiHandler = defineHandler({
  param: z.object({ seriesId: z.string() }),
  json: TachiyomiReadProgressUpdateV2DtoSchema,
})

export const getApiV2SharingLabelsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageStringSchema,
})

export const getApiV2TagsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    series_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    readlist_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    include: z.enum(['SERIES', 'BOOK', 'BOTH']).exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageStringSchema,
})

export const getApiV2UsersHandler = defineHandler({ response: z.array(UserDtoSchema) })

export const postApiV2UsersHandler = defineHandler({
  json: UserCreationDtoSchema,
  response: UserDtoSchema,
})

export const getApiV2UsersAuthenticationActivityHandler = defineHandler({
  query: z.object({
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageAuthenticationActivityDtoSchema,
})

export const getApiV2UsersMeHandler = defineHandler({
  query: z.object({ 'remember-me': z.stringbool().exactOptional() }),
  response: UserDtoSchema,
})

export const getApiV2UsersMeApiKeysHandler = defineHandler({ response: z.array(ApiKeyDtoSchema) })

export const postApiV2UsersMeApiKeysHandler = defineHandler({
  json: ApiKeyRequestDtoSchema,
  response: ApiKeyDtoSchema,
})

export const deleteApiV2UsersMeApiKeysKeyIdHandler = defineHandler({
  param: z.object({ keyId: z.string() }),
})

export const getApiV2UsersMeAuthenticationActivityHandler = defineHandler({
  query: z.object({
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PageAuthenticationActivityDtoSchema,
})

export const patchApiV2UsersMePasswordHandler = defineHandler({ json: PasswordUpdateDtoSchema })

export const deleteApiV2UsersIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchApiV2UsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UserUpdateDtoSchema,
})

export const getApiV2UsersIdAuthenticationActivityLatestHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ apikey_id: z.string().exactOptional() }),
  response: AuthenticationActivityDtoSchema,
})

export const patchApiV2UsersIdPasswordHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PasswordUpdateDtoSchema,
})

export const getApiV3NotableEntitiesHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    kind: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    series_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    readlist_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageResponseNotableEntityDtoSchema,
})

export const getApiV3NotableEntitiesKindsHandler = defineHandler({
  query: z.object({
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    series_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    readlist_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageResponseStringSchema,
})

export const getApiV3NotableEntitiesNamesHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    kind: z.string().exactOptional(),
    library_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    series_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    readlist_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    unpaged: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PageResponseStringSchema,
})
