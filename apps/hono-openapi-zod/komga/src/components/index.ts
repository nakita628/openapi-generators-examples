import * as z from 'zod'

export const AgeRestrictionDtoSchema = z
  .object({ age: z.int32(), restriction: z.enum(['ALLOW_ONLY', 'EXCLUDE']) })
  .meta({ ref: 'AgeRestrictionDto' })

export type AgeRestrictionDto = z.infer<typeof AgeRestrictionDtoSchema>

export const AgeRestrictionUpdateDtoSchema = z
  .object({ age: z.int32(), restriction: z.enum(['ALLOW_ONLY', 'EXCLUDE', 'NONE']) })
  .meta({ ref: 'AgeRestrictionUpdateDto' })

export type AgeRestrictionUpdateDto = z.infer<typeof AgeRestrictionUpdateDtoSchema>

export const AlternateTitleDtoSchema = z
  .object({ label: z.string(), title: z.string() })
  .meta({ ref: 'AlternateTitleDto' })

export type AlternateTitleDto = z.infer<typeof AlternateTitleDtoSchema>

export const AlternateTitleUpdateDtoSchema = z
  .object({ label: z.string().min(1), title: z.string().min(1) })
  .meta({ ref: 'AlternateTitleUpdateDto' })

export type AlternateTitleUpdateDto = z.infer<typeof AlternateTitleUpdateDtoSchema>

export const ApiKeyDtoSchema = z
  .object({
    comment: z.string(),
    createdDate: z.iso.datetime({ offset: true }),
    id: z.string(),
    key: z.string(),
    lastModifiedDate: z.iso.datetime({ offset: true }),
    userId: z.string(),
  })
  .meta({ ref: 'ApiKeyDto' })

export type ApiKeyDto = z.infer<typeof ApiKeyDtoSchema>

export const ApiKeyRequestDtoSchema = z
  .object({ comment: z.string().min(1) })
  .meta({ ref: 'ApiKeyRequestDto' })

export type ApiKeyRequestDto = z.infer<typeof ApiKeyRequestDtoSchema>

export const AuthenticationActivityDtoSchema = z
  .object({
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
  .meta({ ref: 'AuthenticationActivityDto' })

export type AuthenticationActivityDto = z.infer<typeof AuthenticationActivityDtoSchema>

export const AuthorDtoSchema = z
  .object({ name: z.string(), role: z.string() })
  .meta({ ref: 'AuthorDto' })

export type AuthorDto = z.infer<typeof AuthorDtoSchema>

export const AuthorUpdateDtoSchema = z
  .object({ name: z.string().min(1), role: z.string().min(1) })
  .meta({ ref: 'AuthorUpdateDto' })

export type AuthorUpdateDto = z.infer<typeof AuthorUpdateDtoSchema>

export const MediaDtoSchema = z
  .object({
    comment: z.string(),
    epubDivinaCompatible: z.boolean(),
    epubIsKepub: z.boolean(),
    mediaProfile: z.string(),
    mediaType: z.string(),
    pagesCount: z.int32(),
    status: z.string(),
  })
  .meta({ ref: 'MediaDto' })

export type MediaDto = z.infer<typeof MediaDtoSchema>

export const WebLinkDtoSchema = z
  .object({ label: z.string(), url: z.string() })
  .meta({ ref: 'WebLinkDto' })

export type WebLinkDto = z.infer<typeof WebLinkDtoSchema>

export const NotableEntityDtoSchema = z
  .object({ kind: z.string(), name: z.string() })
  .meta({ ref: 'NotableEntityDto' })

export type NotableEntityDto = z.infer<typeof NotableEntityDtoSchema>

export const BookMetadataDtoSchema = z
  .object({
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
  .meta({ ref: 'BookMetadataDto' })

export type BookMetadataDto = z.infer<typeof BookMetadataDtoSchema>

export const ReadProgressDtoSchema = z
  .object({
    completed: z.boolean(),
    created: z.iso.datetime({ offset: true }),
    deviceId: z.string(),
    deviceName: z.string(),
    lastModified: z.iso.datetime({ offset: true }),
    page: z.int32(),
    readDate: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'ReadProgressDto' })

export type ReadProgressDto = z.infer<typeof ReadProgressDtoSchema>

export const BookDtoSchema = z
  .object({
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
  .meta({ ref: 'BookDto' })

export type BookDto = z.infer<typeof BookDtoSchema>

export const BookImportDtoSchema = z
  .object({
    destinationName: z.string().exactOptional(),
    seriesId: z.string(),
    sourceFile: z.string(),
    upgradeBookId: z.string().exactOptional(),
  })
  .meta({ ref: 'BookImportDto' })

export type BookImportDto = z.infer<typeof BookImportDtoSchema>

export const BookImportBatchDtoSchema = z
  .object({ books: z.array(BookImportDtoSchema), copyMode: z.enum(['MOVE', 'COPY', 'HARDLINK']) })
  .meta({ ref: 'BookImportBatchDto' })

export type BookImportBatchDto = z.infer<typeof BookImportBatchDtoSchema>

export const BookMetadataAggregationDtoSchema = z
  .object({
    authors: z.array(AuthorDtoSchema),
    created: z.iso.datetime({ offset: true }),
    lastModified: z.iso.datetime({ offset: true }),
    notableEntities: z.array(NotableEntityDtoSchema),
    releaseDate: z.iso.date().exactOptional(),
    summary: z.string(),
    summaryNumber: z.string(),
    tags: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'BookMetadataAggregationDto' })

export type BookMetadataAggregationDto = z.infer<typeof BookMetadataAggregationDtoSchema>

export const WebLinkUpdateDtoSchema = z
  .object({ label: z.string().min(1), url: z.string().exactOptional() })
  .meta({ ref: 'WebLinkUpdateDto' })

export type WebLinkUpdateDto = z.infer<typeof WebLinkUpdateDtoSchema>

export const NotableEntityUpdateDtoSchema = z
  .object({ kind: z.string().min(1), name: z.string().min(1) })
  .meta({ ref: 'NotableEntityUpdateDto' })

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
  .meta({ ref: 'BookMetadataUpdateDto' })

export type BookMetadataUpdateDto = z.infer<typeof BookMetadataUpdateDtoSchema>

export const SearchOperatorIsSchema = z.object({ value: z.any() }).meta({ ref: 'SearchOperatorIs' })

export type SearchOperatorIs = z.infer<typeof SearchOperatorIsSchema>

export const SearchOperatorIsNotSchema = z
  .object({ value: z.any() })
  .meta({ ref: 'SearchOperatorIsNot' })

export type SearchOperatorIsNot = z.infer<typeof SearchOperatorIsNotSchema>

export const SearchOperatorEqualityStringSchema = z
  .xor([
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
  ])
  .meta({ ref: 'SearchOperatorEqualityString' })

export type SearchOperatorEqualityString = z.infer<typeof SearchOperatorEqualityStringSchema>

export const SearchConditionLibraryIdSchema = z
  .object({ libraryId: SearchOperatorEqualityStringSchema })
  .meta({ ref: 'SearchConditionLibraryId' })

export type SearchConditionLibraryId = z.infer<typeof SearchConditionLibraryIdSchema>

export const SearchConditionReadListIdSchema = z
  .object({ readListId: SearchOperatorEqualityStringSchema })
  .meta({ ref: 'SearchConditionReadListId' })

export type SearchConditionReadListId = z.infer<typeof SearchConditionReadListIdSchema>

export const SearchConditionSeriesIdSchema = z
  .object({ seriesId: SearchOperatorEqualityStringSchema })
  .meta({ ref: 'SearchConditionSeriesId' })

export type SearchConditionSeriesId = z.infer<typeof SearchConditionSeriesIdSchema>

type SearchOperatorBooleanType =
  | z.infer<typeof SearchOperatorIsTrueSchema>
  | z.infer<typeof SearchOperatorIsFalseSchema>

export const SearchOperatorBooleanSchema: z.ZodType<SearchOperatorBooleanType> = z
  .xor([
    z.intersection(
      z.lazy(() => SearchOperatorIsTrueSchema),
      z.object({ operator: z.literal('isTrue') }),
    ),
    z.intersection(
      z.lazy(() => SearchOperatorIsFalseSchema),
      z.object({ operator: z.literal('isFalse') }),
    ),
  ])
  .meta({ ref: 'SearchOperatorBoolean' })

export type SearchOperatorBoolean = z.infer<typeof SearchOperatorBooleanSchema>

type SearchOperatorIsTrueType = z.infer<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsTrueSchema: z.ZodType<SearchOperatorIsTrueType> = z
  .lazy(() => SearchOperatorBooleanSchema)
  .meta({ ref: 'SearchOperatorIsTrue' })

export type SearchOperatorIsTrue = z.infer<typeof SearchOperatorIsTrueSchema>

type SearchOperatorIsFalseType = z.infer<typeof SearchOperatorBooleanSchema>

export const SearchOperatorIsFalseSchema: z.ZodType<SearchOperatorIsFalseType> = z
  .lazy(() => SearchOperatorBooleanSchema)
  .meta({ ref: 'SearchOperatorIsFalse' })

export type SearchOperatorIsFalse = z.infer<typeof SearchOperatorIsFalseSchema>

export const SearchConditionDeletedSchema = z
  .object({ deleted: SearchOperatorBooleanSchema })
  .meta({ ref: 'SearchConditionDeleted' })

export type SearchConditionDeleted = z.infer<typeof SearchConditionDeletedSchema>

export const SearchConditionOneShotSchema = z
  .object({ oneShot: SearchOperatorBooleanSchema })
  .meta({ ref: 'SearchConditionOneShot' })

export type SearchConditionOneShot = z.infer<typeof SearchConditionOneShotSchema>

export const SearchOperatorBeginsWithSchema = z
  .object({ value: z.string() })
  .meta({ ref: 'SearchOperatorBeginsWith' })

export type SearchOperatorBeginsWith = z.infer<typeof SearchOperatorBeginsWithSchema>

export const SearchOperatorDoesNotBeginWithSchema = z
  .object({ value: z.string() })
  .meta({ ref: 'SearchOperatorDoesNotBeginWith' })

export type SearchOperatorDoesNotBeginWith = z.infer<typeof SearchOperatorDoesNotBeginWithSchema>

export const SearchOperatorContainsSchema = z
  .object({ value: z.string() })
  .meta({ ref: 'SearchOperatorContains' })

export type SearchOperatorContains = z.infer<typeof SearchOperatorContainsSchema>

export const SearchOperatorDoesNotContainSchema = z
  .object({ value: z.string() })
  .meta({ ref: 'SearchOperatorDoesNotContain' })

export type SearchOperatorDoesNotContain = z.infer<typeof SearchOperatorDoesNotContainSchema>

export const SearchOperatorEndsWithSchema = z
  .object({ value: z.string() })
  .meta({ ref: 'SearchOperatorEndsWith' })

export type SearchOperatorEndsWith = z.infer<typeof SearchOperatorEndsWithSchema>

export const SearchOperatorDoesNotEndWithSchema = z
  .object({ value: z.string() })
  .meta({ ref: 'SearchOperatorDoesNotEndWith' })

export type SearchOperatorDoesNotEndWith = z.infer<typeof SearchOperatorDoesNotEndWithSchema>

export const SearchOperatorStringSchema = z
  .xor([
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
  .meta({ ref: 'SearchOperatorString' })

export type SearchOperatorString = z.infer<typeof SearchOperatorStringSchema>

export const SearchConditionTitleSchema = z
  .object({ title: SearchOperatorStringSchema })
  .meta({ ref: 'SearchConditionTitle' })

export type SearchConditionTitle = z.infer<typeof SearchConditionTitleSchema>

export const SearchOperatorBeforeSchema = z
  .object({ dateTime: z.iso.datetime({ offset: true }) })
  .meta({ ref: 'SearchOperatorBefore' })

export type SearchOperatorBefore = z.infer<typeof SearchOperatorBeforeSchema>

export const SearchOperatorAfterSchema = z
  .object({ dateTime: z.iso.datetime({ offset: true }) })
  .meta({ ref: 'SearchOperatorAfter' })

export type SearchOperatorAfter = z.infer<typeof SearchOperatorAfterSchema>

export const SearchOperatorIsInTheLastSchema = z
  .object({ duration: z.string() })
  .meta({ ref: 'SearchOperatorIsInTheLast' })

export type SearchOperatorIsInTheLast = z.infer<typeof SearchOperatorIsInTheLastSchema>

export const SearchOperatorIsNotInTheLastSchema = z
  .object({ duration: z.string() })
  .meta({ ref: 'SearchOperatorIsNotInTheLast' })

export type SearchOperatorIsNotInTheLast = z.infer<typeof SearchOperatorIsNotInTheLastSchema>

type SearchOperatorDateType =
  | z.infer<typeof SearchOperatorBeforeSchema>
  | z.infer<typeof SearchOperatorAfterSchema>
  | z.infer<typeof SearchOperatorIsInTheLastSchema>
  | z.infer<typeof SearchOperatorIsNotInTheLastSchema>
  | z.infer<typeof SearchOperatorIsNullSchema>
  | z.infer<typeof SearchOperatorIsNotNullSchema>

export const SearchOperatorDateSchema: z.ZodType<SearchOperatorDateType> = z
  .xor([
    z.intersection(SearchOperatorBeforeSchema, z.object({ operator: z.literal('before') })),
    z.intersection(SearchOperatorAfterSchema, z.object({ operator: z.literal('after') })),
    z.intersection(
      SearchOperatorIsInTheLastSchema,
      z.object({ operator: z.literal('isInTheLast') }),
    ),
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
  .meta({ ref: 'SearchOperatorDate' })

export type SearchOperatorDate = z.infer<typeof SearchOperatorDateSchema>

type SearchOperatorIsNullType = z.infer<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNullSchema: z.ZodType<SearchOperatorIsNullType> = z
  .lazy(() => SearchOperatorDateSchema)
  .meta({ ref: 'SearchOperatorIsNull' })

export type SearchOperatorIsNull = z.infer<typeof SearchOperatorIsNullSchema>

type SearchOperatorIsNotNullType = z.infer<typeof SearchOperatorDateSchema>

export const SearchOperatorIsNotNullSchema: z.ZodType<SearchOperatorIsNotNullType> = z
  .lazy(() => SearchOperatorDateSchema)
  .meta({ ref: 'SearchOperatorIsNotNull' })

export type SearchOperatorIsNotNull = z.infer<typeof SearchOperatorIsNotNullSchema>

export const SearchConditionReleaseDateSchema = z
  .object({ releaseDate: SearchOperatorDateSchema })
  .meta({ ref: 'SearchConditionReleaseDate' })

export type SearchConditionReleaseDate = z.infer<typeof SearchConditionReleaseDateSchema>

export const SearchOperatorGreaterThanSchema = z
  .object({ value: z.any() })
  .meta({ ref: 'SearchOperatorGreaterThan' })

export type SearchOperatorGreaterThan = z.infer<typeof SearchOperatorGreaterThanSchema>

export const SearchOperatorLessThanSchema = z
  .object({ value: z.any() })
  .meta({ ref: 'SearchOperatorLessThan' })

export type SearchOperatorLessThan = z.infer<typeof SearchOperatorLessThanSchema>

type SearchOperatorEqualityNullableStringType =
  | z.infer<typeof SearchOperatorIsSchema>
  | z.infer<typeof SearchOperatorIsNotSchema>
  | z.infer<typeof SearchOperatorIsNullTSchema>
  | z.infer<typeof SearchOperatorIsNotNullTSchema>

export const SearchOperatorEqualityNullableStringSchema: z.ZodType<SearchOperatorEqualityNullableStringType> =
  z
    .xor([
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
    .meta({ ref: 'SearchOperatorEqualityNullableString' })

export type SearchOperatorEqualityNullableString = z.infer<
  typeof SearchOperatorEqualityNullableStringSchema
>

type SearchOperatorIsNullTType = z.infer<typeof SearchOperatorNumericNullableIntegerSchema> &
  z.infer<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNullTSchema: z.ZodType<SearchOperatorIsNullTType> = z
  .intersection(
    z.lazy(() => SearchOperatorNumericNullableIntegerSchema),
    z.lazy(() => SearchOperatorEqualityNullableStringSchema),
  )
  .meta({ ref: 'SearchOperatorIsNullT' })

export type SearchOperatorIsNullT = z.infer<typeof SearchOperatorIsNullTSchema>

type SearchOperatorNumericNullableIntegerType =
  | z.infer<typeof SearchOperatorGreaterThanSchema>
  | z.infer<typeof SearchOperatorLessThanSchema>
  | z.infer<typeof SearchOperatorIsNullTSchema>
  | z.infer<typeof SearchOperatorIsNotNullTSchema>
  | z.infer<typeof SearchOperatorIsSchema>
  | z.infer<typeof SearchOperatorIsNotSchema>

export const SearchOperatorNumericNullableIntegerSchema: z.ZodType<SearchOperatorNumericNullableIntegerType> =
  z
    .xor([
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
    .meta({ ref: 'SearchOperatorNumericNullableInteger' })

export type SearchOperatorNumericNullableInteger = z.infer<
  typeof SearchOperatorNumericNullableIntegerSchema
>

type SearchOperatorIsNotNullTType = z.infer<typeof SearchOperatorNumericNullableIntegerSchema> &
  z.infer<typeof SearchOperatorEqualityNullableStringSchema>

export const SearchOperatorIsNotNullTSchema: z.ZodType<SearchOperatorIsNotNullTType> = z
  .intersection(
    z.lazy(() => SearchOperatorNumericNullableIntegerSchema),
    z.lazy(() => SearchOperatorEqualityNullableStringSchema),
  )
  .meta({ ref: 'SearchOperatorIsNotNullT' })

export type SearchOperatorIsNotNullT = z.infer<typeof SearchOperatorIsNotNullTSchema>

export const SearchConditionTagSchema = z
  .object({ tag: SearchOperatorEqualityNullableStringSchema })
  .meta({ ref: 'SearchConditionTag' })

export type SearchConditionTag = z.infer<typeof SearchConditionTagSchema>

export const SearchOperatorNumericTFloatSchema = z
  .xor([
    z.intersection(
      SearchOperatorGreaterThanSchema,
      z.object({ operator: z.literal('greaterThan') }),
    ),
    z.intersection(SearchOperatorLessThanSchema, z.object({ operator: z.literal('lessThan') })),
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
  ])
  .meta({ ref: 'SearchOperatorNumericTFloat' })

export type SearchOperatorNumericTFloat = z.infer<typeof SearchOperatorNumericTFloatSchema>

export const SearchConditionNumberSortSchema = z
  .object({ numberSort: SearchOperatorNumericTFloatSchema })
  .meta({ ref: 'SearchConditionNumberSort' })

export type SearchConditionNumberSort = z.infer<typeof SearchConditionNumberSortSchema>

export const SearchOperatorEqualityReadStatusSchema = z
  .xor([
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
  ])
  .meta({ ref: 'SearchOperatorEqualityReadStatus' })

export type SearchOperatorEqualityReadStatus = z.infer<
  typeof SearchOperatorEqualityReadStatusSchema
>

export const SearchConditionReadStatusSchema = z
  .object({ readStatus: SearchOperatorEqualityReadStatusSchema })
  .meta({ ref: 'SearchConditionReadStatus' })

export type SearchConditionReadStatus = z.infer<typeof SearchConditionReadStatusSchema>

export const SearchOperatorEqualityStatusSchema = z
  .xor([
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
  ])
  .meta({ ref: 'SearchOperatorEqualityStatus' })

export type SearchOperatorEqualityStatus = z.infer<typeof SearchOperatorEqualityStatusSchema>

export const SearchConditionMediaStatusSchema = z
  .object({ mediaStatus: SearchOperatorEqualityStatusSchema })
  .meta({ ref: 'SearchConditionMediaStatus' })

export type SearchConditionMediaStatus = z.infer<typeof SearchConditionMediaStatusSchema>

export const SearchOperatorEqualityMediaProfileSchema = z
  .xor([
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
  ])
  .meta({ ref: 'SearchOperatorEqualityMediaProfile' })

export type SearchOperatorEqualityMediaProfile = z.infer<
  typeof SearchOperatorEqualityMediaProfileSchema
>

export const SearchConditionMediaProfileSchema = z
  .object({ mediaProfile: SearchOperatorEqualityMediaProfileSchema })
  .meta({ ref: 'SearchConditionMediaProfile' })

export type SearchConditionMediaProfile = z.infer<typeof SearchConditionMediaProfileSchema>

export const SearchOperatorEqualityAuthorMatchSchema = z
  .xor([
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
  ])
  .meta({ ref: 'SearchOperatorEqualityAuthorMatch' })

export type SearchOperatorEqualityAuthorMatch = z.infer<
  typeof SearchOperatorEqualityAuthorMatchSchema
>

export const SearchConditionAuthorSchema = z
  .object({ author: SearchOperatorEqualityAuthorMatchSchema })
  .meta({ ref: 'SearchConditionAuthor' })

export type SearchConditionAuthor = z.infer<typeof SearchConditionAuthorSchema>

export const SearchOperatorEqualityNotableEntityMatchSchema = z
  .xor([
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
  ])
  .meta({ ref: 'SearchOperatorEqualityNotableEntityMatch' })

export type SearchOperatorEqualityNotableEntityMatch = z.infer<
  typeof SearchOperatorEqualityNotableEntityMatchSchema
>

export const SearchConditionNotableEntitySchema = z
  .object({ notableEntity: SearchOperatorEqualityNotableEntityMatchSchema })
  .meta({ ref: 'SearchConditionNotableEntity' })

export type SearchConditionNotableEntity = z.infer<typeof SearchConditionNotableEntitySchema>

export const SearchOperatorEqualityPosterMatchSchema = z
  .xor([
    z.intersection(SearchOperatorIsSchema, z.object({ operator: z.literal('is') })),
    z.intersection(SearchOperatorIsNotSchema, z.object({ operator: z.literal('isNot') })),
  ])
  .meta({ ref: 'SearchOperatorEqualityPosterMatch' })

export type SearchOperatorEqualityPosterMatch = z.infer<
  typeof SearchOperatorEqualityPosterMatchSchema
>

export const SearchConditionPosterSchema = z
  .object({ poster: SearchOperatorEqualityPosterMatchSchema })
  .meta({ ref: 'SearchConditionPoster' })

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

export const SearchConditionBookSchema: z.ZodType<SearchConditionBookType> = z
  .xor([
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
  .meta({ ref: 'SearchConditionBook' })

export type SearchConditionBook = z.infer<typeof SearchConditionBookSchema>

type SearchConditionAnyOfBookType = { anyOf: z.infer<typeof SearchConditionBookSchema>[] }

export const SearchConditionAnyOfBookSchema: z.ZodType<SearchConditionAnyOfBookType> = z
  .object({ anyOf: z.array(z.lazy(() => SearchConditionBookSchema)) })
  .meta({ ref: 'SearchConditionAnyOfBook' })

export type SearchConditionAnyOfBook = z.infer<typeof SearchConditionAnyOfBookSchema>

type SearchConditionAllOfBookType = { allOf: z.infer<typeof SearchConditionBookSchema>[] }

export const SearchConditionAllOfBookSchema: z.ZodType<SearchConditionAllOfBookType> = z
  .object({ allOf: z.array(z.lazy(() => SearchConditionBookSchema)) })
  .meta({ ref: 'SearchConditionAllOfBook' })

export type SearchConditionAllOfBook = z.infer<typeof SearchConditionAllOfBookSchema>

export const BookSearchSchema = z
  .object({
    condition: SearchConditionBookSchema.exactOptional(),
    fullTextSearch: z.string().exactOptional(),
  })
  .meta({ ref: 'BookSearch' })

export type BookSearch = z.infer<typeof BookSearchSchema>

export const ClaimStatusSchema = z.object({ isClaimed: z.boolean() }).meta({ ref: 'ClaimStatus' })

export type ClaimStatus = z.infer<typeof ClaimStatusSchema>

export const ClientSettingDtoSchema = z
  .object({ allowUnauthorized: z.boolean().exactOptional(), value: z.string() })
  .meta({ ref: 'ClientSettingDto' })

export type ClientSettingDto = z.infer<typeof ClientSettingDtoSchema>

export const ClientSettingGlobalUpdateDtoSchema = z
  .object({ allowUnauthorized: z.boolean(), value: z.string().min(1) })
  .meta({ ref: 'ClientSettingGlobalUpdateDto' })

export type ClientSettingGlobalUpdateDto = z.infer<typeof ClientSettingGlobalUpdateDtoSchema>

export const ClientSettingUserUpdateDtoSchema = z
  .object({ value: z.string().min(1) })
  .meta({ ref: 'ClientSettingUserUpdateDto' })

export type ClientSettingUserUpdateDto = z.infer<typeof ClientSettingUserUpdateDtoSchema>

export const CollectionCreationDtoSchema = z
  .object({ name: z.string().min(1), ordered: z.boolean(), seriesIds: z.array(z.string()).min(1) })
  .meta({ ref: 'CollectionCreationDto' })

export type CollectionCreationDto = z.infer<typeof CollectionCreationDtoSchema>

export const CollectionDtoSchema = z
  .object({
    createdDate: z.iso.datetime({ offset: true }),
    filtered: z.boolean(),
    id: z.string(),
    lastModifiedDate: z.iso.datetime({ offset: true }),
    name: z.string(),
    ordered: z.boolean(),
    seriesIds: z.array(z.string()),
  })
  .meta({ ref: 'CollectionDto' })

export type CollectionDto = z.infer<typeof CollectionDtoSchema>

export const CollectionUpdateDtoSchema = z
  .object({
    name: z.string().exactOptional(),
    ordered: z.boolean().exactOptional(),
    seriesIds: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'CollectionUpdateDto' })

export type CollectionUpdateDto = z.infer<typeof CollectionUpdateDtoSchema>

export const PathDtoSchema = z
  .object({ name: z.string(), path: z.string(), type: z.string() })
  .meta({ ref: 'PathDto' })

export type PathDto = z.infer<typeof PathDtoSchema>

export const DirectoryListingDtoSchema = z
  .object({
    directories: z.array(PathDtoSchema),
    files: z.array(PathDtoSchema),
    parent: z.string().exactOptional(),
  })
  .meta({ ref: 'DirectoryListingDto' })

export type DirectoryListingDto = z.infer<typeof DirectoryListingDtoSchema>

export const DirectoryRequestDtoSchema = z
  .object({ path: z.string(), showFiles: z.boolean() })
  .meta({ ref: 'DirectoryRequestDto' })

export type DirectoryRequestDto = z.infer<typeof DirectoryRequestDtoSchema>

export const GroupCountDtoSchema = z
  .object({ count: z.int32(), group: z.string() })
  .meta({ ref: 'GroupCountDto' })

export type GroupCountDto = z.infer<typeof GroupCountDtoSchema>

export const HistoricalEventDtoSchema = z
  .object({
    bookId: z.string().exactOptional(),
    id: z.string(),
    properties: z.record(z.string(), z.string()),
    seriesId: z.string().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }),
    type: z.string(),
  })
  .meta({ ref: 'HistoricalEventDto' })

export type HistoricalEventDto = z.infer<typeof HistoricalEventDtoSchema>

export const ItemAuthorDtoSchema = z
  .object({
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
  .meta({ ref: 'ItemAuthorDto' })

export type ItemAuthorDto = z.infer<typeof ItemAuthorDtoSchema>

export const KomgaExtensionDtoSchema = z
  .object({
    read: z
      .boolean()
      .meta({
        description: 'Whether the current item has been marked read by the current user',
        examples: [false],
      }),
  })
  .meta({ ref: 'KomgaExtensionDto' })

export type KomgaExtensionDto = z.infer<typeof KomgaExtensionDtoSchema>

export const ItemDtoSchema = z
  .object({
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
  .meta({ ref: 'ItemDto' })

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
  .meta({ ref: 'JsonFeedDto' })

export type JsonFeedDto = z.infer<typeof JsonFeedDtoSchema>

export const LibraryCreationDtoSchema = z
  .object({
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
  .meta({ ref: 'LibraryCreationDto' })

export type LibraryCreationDto = z.infer<typeof LibraryCreationDtoSchema>

export const LibraryDtoSchema = z
  .object({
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
  .meta({ ref: 'LibraryDto' })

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
  .meta({ ref: 'LibraryUpdateDto' })

export type LibraryUpdateDto = z.infer<typeof LibraryUpdateDtoSchema>

export const LocationSchema = z
  .object({
    fragments: z.array(z.string()),
    position: z.int32().exactOptional(),
    progression: z.float32().exactOptional(),
    totalProgression: z.float32().exactOptional(),
  })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const MediaTypeSchema = z
  .object({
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
  .meta({ ref: 'MediaType' })

export type MediaType = z.infer<typeof MediaTypeSchema>

export const OAuth2ClientDtoSchema = z
  .object({ name: z.string(), registrationId: z.string() })
  .meta({ ref: 'OAuth2ClientDto' })

export type OAuth2ClientDto = z.infer<typeof OAuth2ClientDtoSchema>

export const SortObjectSchema = z
  .object({
    empty: z.boolean().exactOptional(),
    sorted: z.boolean().exactOptional(),
    unsorted: z.boolean().exactOptional(),
  })
  .meta({ ref: 'SortObject' })

export type SortObject = z.infer<typeof SortObjectSchema>

export const PageableObjectSchema = z
  .object({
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
  .meta({ ref: 'PageableObject' })

export type PageableObject = z.infer<typeof PageableObjectSchema>

export const PageAuthenticationActivityDtoSchema = z
  .object({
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
  .meta({ ref: 'PageAuthenticationActivityDto' })

export type PageAuthenticationActivityDto = z.infer<typeof PageAuthenticationActivityDtoSchema>

export const PageAuthorDtoSchema = z
  .object({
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
  .meta({ ref: 'PageAuthorDto' })

export type PageAuthorDto = z.infer<typeof PageAuthorDtoSchema>

export const PageBookDtoSchema = z
  .object({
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
  .meta({ ref: 'PageBookDto' })

export type PageBookDto = z.infer<typeof PageBookDtoSchema>

export const PageCollectionDtoSchema = z
  .object({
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
  .meta({ ref: 'PageCollectionDto' })

export type PageCollectionDto = z.infer<typeof PageCollectionDtoSchema>

export const PageDtoSchema = z
  .object({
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
  .meta({ ref: 'PageDto' })

export type PageDto = z.infer<typeof PageDtoSchema>

export const PageHashCreationDtoSchema = z
  .object({
    action: z.enum(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE']),
    hash: z.string().min(1),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'PageHashCreationDto' })

export type PageHashCreationDto = z.infer<typeof PageHashCreationDtoSchema>

export const PageHashKnownDtoSchema = z
  .object({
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
  .meta({ ref: 'PageHashKnownDto' })

export type PageHashKnownDto = z.infer<typeof PageHashKnownDtoSchema>

export const PageHashMatchDtoSchema = z
  .object({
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
  .meta({ ref: 'PageHashMatchDto' })

export type PageHashMatchDto = z.infer<typeof PageHashMatchDtoSchema>

export const PageHashUnknownDtoSchema = z
  .object({
    hash: z.string(),
    matchCount: z.int32(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'PageHashUnknownDto' })

export type PageHashUnknownDto = z.infer<typeof PageHashUnknownDtoSchema>

export const PageHistoricalEventDtoSchema = z
  .object({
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
  .meta({ ref: 'PageHistoricalEventDto' })

export type PageHistoricalEventDto = z.infer<typeof PageHistoricalEventDtoSchema>

export const PageIntegerSchema = z
  .object({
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
  .meta({ ref: 'PageInteger' })

export type PageInteger = z.infer<typeof PageIntegerSchema>

export const PagePageHashKnownDtoSchema = z
  .object({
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
  .meta({ ref: 'PagePageHashKnownDto' })

export type PagePageHashKnownDto = z.infer<typeof PagePageHashKnownDtoSchema>

export const PagePageHashMatchDtoSchema = z
  .object({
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
  .meta({ ref: 'PagePageHashMatchDto' })

export type PagePageHashMatchDto = z.infer<typeof PagePageHashMatchDtoSchema>

export const PagePageHashUnknownDtoSchema = z
  .object({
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
  .meta({ ref: 'PagePageHashUnknownDto' })

export type PagePageHashUnknownDto = z.infer<typeof PagePageHashUnknownDtoSchema>

export const ReadListDtoSchema = z
  .object({
    bookIds: z.array(z.string()),
    createdDate: z.iso.datetime({ offset: true }),
    filtered: z.boolean(),
    id: z.string(),
    lastModifiedDate: z.iso.datetime({ offset: true }),
    name: z.string(),
    ordered: z.boolean(),
    summary: z.string(),
  })
  .meta({ ref: 'ReadListDto' })

export type ReadListDto = z.infer<typeof ReadListDtoSchema>

export const PageReadListDtoSchema = z
  .object({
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
  .meta({ ref: 'PageReadListDto' })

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
  .meta({ ref: 'PageResponseNotableEntityDto' })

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
  .meta({ ref: 'PageResponseString' })

export type PageResponseString = z.infer<typeof PageResponseStringSchema>

export const SeriesMetadataDtoSchema = z
  .object({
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
  .meta({ ref: 'SeriesMetadataDto' })

export type SeriesMetadataDto = z.infer<typeof SeriesMetadataDtoSchema>

export const SeriesDtoSchema = z
  .object({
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
  .meta({ ref: 'SeriesDto' })

export type SeriesDto = z.infer<typeof SeriesDtoSchema>

export const PageSeriesDtoSchema = z
  .object({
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
  .meta({ ref: 'PageSeriesDto' })

export type PageSeriesDto = z.infer<typeof PageSeriesDtoSchema>

export const PageStringSchema = z
  .object({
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
  .meta({ ref: 'PageString' })

export type PageString = z.infer<typeof PageStringSchema>

export const PasswordUpdateDtoSchema = z
  .object({ password: z.string().min(1) })
  .meta({ ref: 'PasswordUpdateDto' })

export type PasswordUpdateDto = z.infer<typeof PasswordUpdateDtoSchema>

export const R2DeviceSchema = z
  .object({ id: z.string(), name: z.string() })
  .meta({ ref: 'R2Device' })

export type R2Device = z.infer<typeof R2DeviceSchema>

export const TextSchema = z
  .object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    highlight: z.string().exactOptional(),
  })
  .meta({ ref: 'Text' })

export type Text = z.infer<typeof TextSchema>

export const R2LocatorSchema = z
  .object({
    href: z.string(),
    koboSpan: z.string().exactOptional(),
    locations: LocationSchema.exactOptional(),
    text: TextSchema.exactOptional(),
    title: z.string().exactOptional(),
    type: z.string(),
  })
  .meta({ ref: 'R2Locator' })

export type R2Locator = z.infer<typeof R2LocatorSchema>

export const R2PositionsSchema = z
  .object({ positions: z.array(R2LocatorSchema), total: z.int32() })
  .meta({ ref: 'R2Positions' })

export type R2Positions = z.infer<typeof R2PositionsSchema>

export const R2ProgressionSchema = z
  .object({
    device: R2DeviceSchema,
    locator: R2LocatorSchema,
    modified: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'R2Progression' })

export type R2Progression = z.infer<typeof R2ProgressionSchema>

export const ReadListCreationDtoSchema = z
  .object({
    bookIds: z.array(z.string()).min(1),
    name: z.string().min(1),
    ordered: z.boolean(),
    summary: z.string(),
  })
  .meta({ ref: 'ReadListCreationDto' })

export type ReadListCreationDto = z.infer<typeof ReadListCreationDtoSchema>

export const ReadListMatchDtoSchema = z
  .object({ errorCode: z.string(), name: z.string() })
  .meta({ ref: 'ReadListMatchDto' })

export type ReadListMatchDto = z.infer<typeof ReadListMatchDtoSchema>

export const ReadListRequestBookDtoSchema = z
  .object({
    number: z.string(),
    series: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'ReadListRequestBookDto' })

export type ReadListRequestBookDto = z.infer<typeof ReadListRequestBookDtoSchema>

export const ReadListRequestBookMatchBookDtoSchema = z
  .object({ bookId: z.string(), number: z.string(), title: z.string() })
  .meta({ ref: 'ReadListRequestBookMatchBookDto' })

export type ReadListRequestBookMatchBookDto = z.infer<typeof ReadListRequestBookMatchBookDtoSchema>

export const ReadListRequestBookMatchSeriesDtoSchema = z
  .object({ releaseDate: z.iso.date().exactOptional(), seriesId: z.string(), title: z.string() })
  .meta({ ref: 'ReadListRequestBookMatchSeriesDto' })

export type ReadListRequestBookMatchSeriesDto = z.infer<
  typeof ReadListRequestBookMatchSeriesDtoSchema
>

export const ReadListRequestBookMatchDtoSchema = z
  .object({
    books: z.array(ReadListRequestBookMatchBookDtoSchema),
    series: ReadListRequestBookMatchSeriesDtoSchema,
  })
  .meta({ ref: 'ReadListRequestBookMatchDto' })

export type ReadListRequestBookMatchDto = z.infer<typeof ReadListRequestBookMatchDtoSchema>

export const ReadListRequestBookMatchesDtoSchema = z
  .object({
    matches: z.array(ReadListRequestBookMatchDtoSchema),
    request: ReadListRequestBookDtoSchema,
  })
  .meta({ ref: 'ReadListRequestBookMatchesDto' })

export type ReadListRequestBookMatchesDto = z.infer<typeof ReadListRequestBookMatchesDtoSchema>

export const ReadListRequestMatchDtoSchema = z
  .object({
    errorCode: z.string(),
    readListMatch: ReadListMatchDtoSchema,
    requests: z.array(ReadListRequestBookMatchesDtoSchema),
  })
  .meta({ ref: 'ReadListRequestMatchDto' })

export type ReadListRequestMatchDto = z.infer<typeof ReadListRequestMatchDtoSchema>

export const ReadListUpdateDtoSchema = z
  .object({
    bookIds: z.array(z.string()).exactOptional(),
    name: z.string().exactOptional(),
    ordered: z.boolean().exactOptional(),
    summary: z.string().exactOptional(),
  })
  .meta({ ref: 'ReadListUpdateDto' })

export type ReadListUpdateDto = z.infer<typeof ReadListUpdateDtoSchema>

export const ReadProgressUpdateDtoSchema = z
  .object({ completed: z.boolean().exactOptional(), page: z.int32().exactOptional() })
  .meta({
    description:
      'page can be omitted if completed is set to true. completed can be omitted, and will be set accordingly depending on the page passed and the total number of pages in the book.',
  })
  .meta({ ref: 'ReadProgressUpdateDto' })

export type ReadProgressUpdateDto = z.infer<typeof ReadProgressUpdateDtoSchema>

export const ReleaseDtoSchema = z
  .object({
    description: z.string(),
    latest: z.boolean(),
    preRelease: z.boolean(),
    releaseDate: z.iso.datetime({ offset: true }),
    url: z.string(),
    version: z.string(),
  })
  .meta({ ref: 'ReleaseDto' })

export type ReleaseDto = z.infer<typeof ReleaseDtoSchema>

export const ScanRequestDtoSchema = z.object({ path: z.string() }).meta({ ref: 'ScanRequestDto' })

export type ScanRequestDto = z.infer<typeof ScanRequestDtoSchema>

export const SearchConditionAgeRatingSchema = z
  .object({ ageRating: SearchOperatorNumericNullableIntegerSchema })
  .meta({ ref: 'SearchConditionAgeRating' })

export type SearchConditionAgeRating = z.infer<typeof SearchConditionAgeRatingSchema>

export const SearchConditionCollectionIdSchema = z
  .object({ collectionId: SearchOperatorEqualityStringSchema })
  .meta({ ref: 'SearchConditionCollectionId' })

export type SearchConditionCollectionId = z.infer<typeof SearchConditionCollectionIdSchema>

export const SearchConditionCompleteSchema = z
  .object({ complete: SearchOperatorBooleanSchema })
  .meta({ ref: 'SearchConditionComplete' })

export type SearchConditionComplete = z.infer<typeof SearchConditionCompleteSchema>

export const SearchConditionTitleSortSchema = z
  .object({ titleSort: SearchOperatorStringSchema })
  .meta({ ref: 'SearchConditionTitleSort' })

export type SearchConditionTitleSort = z.infer<typeof SearchConditionTitleSortSchema>

export const SearchConditionSharingLabelSchema = z
  .object({ sharingLabel: SearchOperatorEqualityNullableStringSchema })
  .meta({ ref: 'SearchConditionSharingLabel' })

export type SearchConditionSharingLabel = z.infer<typeof SearchConditionSharingLabelSchema>

export const SearchConditionPublisherSchema = z
  .object({ publisher: SearchOperatorEqualityStringSchema })
  .meta({ ref: 'SearchConditionPublisher' })

export type SearchConditionPublisher = z.infer<typeof SearchConditionPublisherSchema>

export const SearchConditionLanguageSchema = z
  .object({ language: SearchOperatorEqualityStringSchema })
  .meta({ ref: 'SearchConditionLanguage' })

export type SearchConditionLanguage = z.infer<typeof SearchConditionLanguageSchema>

export const SearchConditionGenreSchema = z
  .object({ genre: SearchOperatorEqualityNullableStringSchema })
  .meta({ ref: 'SearchConditionGenre' })

export type SearchConditionGenre = z.infer<typeof SearchConditionGenreSchema>

export const SearchConditionSeriesStatusSchema = z
  .object({ seriesStatus: SearchOperatorEqualityStatusSchema })
  .meta({ ref: 'SearchConditionSeriesStatus' })

export type SearchConditionSeriesStatus = z.infer<typeof SearchConditionSeriesStatusSchema>

type SearchConditionAllOfSeriesType = { allOf: z.infer<typeof SearchConditionSeriesSchema>[] }

export const SearchConditionAllOfSeriesSchema: z.ZodType<SearchConditionAllOfSeriesType> = z
  .object({ allOf: z.array(z.lazy(() => SearchConditionSeriesSchema)) })
  .meta({ ref: 'SearchConditionAllOfSeries' })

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

export const SearchConditionSeriesSchema: z.ZodType<SearchConditionSeriesType> = z
  .xor([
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
  .meta({ ref: 'SearchConditionSeries' })

export type SearchConditionSeries = z.infer<typeof SearchConditionSeriesSchema>

type SearchConditionAnyOfSeriesType = { anyOf: z.infer<typeof SearchConditionSeriesSchema>[] }

export const SearchConditionAnyOfSeriesSchema: z.ZodType<SearchConditionAnyOfSeriesType> = z
  .object({ anyOf: z.array(z.lazy(() => SearchConditionSeriesSchema)) })
  .meta({ ref: 'SearchConditionAnyOfSeries' })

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
  .meta({ ref: 'SeriesMetadataUpdateDto' })

export type SeriesMetadataUpdateDto = z.infer<typeof SeriesMetadataUpdateDtoSchema>

export const SeriesSearchSchema = z
  .object({
    condition: SearchConditionSeriesSchema.exactOptional(),
    fullTextSearch: z.string().exactOptional(),
  })
  .meta({ ref: 'SeriesSearch' })

export type SeriesSearch = z.infer<typeof SeriesSearchSchema>

export const SettingMultiSourceIntegerSchema = z
  .object({
    configurationSource: z.int32().exactOptional(),
    databaseSource: z.int32().exactOptional(),
    effectiveValue: z.int32().exactOptional(),
  })
  .meta({ ref: 'SettingMultiSourceInteger' })

export type SettingMultiSourceInteger = z.infer<typeof SettingMultiSourceIntegerSchema>

export const SettingMultiSourceStringSchema = z
  .object({
    configurationSource: z.string().exactOptional(),
    databaseSource: z.string().exactOptional(),
    effectiveValue: z.string().exactOptional(),
  })
  .meta({ ref: 'SettingMultiSourceString' })

export type SettingMultiSourceString = z.infer<typeof SettingMultiSourceStringSchema>

export const SettingsDtoSchema = z
  .object({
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
  .meta({ ref: 'SettingsDto' })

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
  .meta({ ref: 'SettingsUpdateDto' })

export type SettingsUpdateDto = z.infer<typeof SettingsUpdateDtoSchema>

export const SharedLibrariesUpdateDtoSchema = z
  .object({
    all: z.boolean(),
    libraryIds: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'SharedLibrariesUpdateDto' })

export type SharedLibrariesUpdateDto = z.infer<typeof SharedLibrariesUpdateDtoSchema>

export const StreamingResponseBodySchema = z.any().meta({ ref: 'StreamingResponseBody' })

export type StreamingResponseBody = z.infer<typeof StreamingResponseBodySchema>

export const TachiyomiReadProgressDtoSchema = z
  .object({
    booksCount: z.int32(),
    booksInProgressCount: z.int32(),
    booksReadCount: z.int32(),
    booksUnreadCount: z.int32(),
    lastReadContinuousIndex: z.int32(),
  })
  .meta({ ref: 'TachiyomiReadProgressDto' })

export type TachiyomiReadProgressDto = z.infer<typeof TachiyomiReadProgressDtoSchema>

export const TachiyomiReadProgressUpdateDtoSchema = z
  .object({ lastBookRead: z.int32() })
  .meta({ ref: 'TachiyomiReadProgressUpdateDto' })

export type TachiyomiReadProgressUpdateDto = z.infer<typeof TachiyomiReadProgressUpdateDtoSchema>

export const TachiyomiReadProgressUpdateV2DtoSchema = z
  .object({ lastBookNumberSortRead: z.float32() })
  .meta({ ref: 'TachiyomiReadProgressUpdateV2Dto' })

export type TachiyomiReadProgressUpdateV2Dto = z.infer<
  typeof TachiyomiReadProgressUpdateV2DtoSchema
>

export const TachiyomiReadProgressV2DtoSchema = z
  .object({
    booksCount: z.int32(),
    booksInProgressCount: z.int32(),
    booksReadCount: z.int32(),
    booksUnreadCount: z.int32(),
    lastReadContinuousNumberSort: z.float32(),
    maxNumberSort: z.float32(),
  })
  .meta({ ref: 'TachiyomiReadProgressV2Dto' })

export type TachiyomiReadProgressV2Dto = z.infer<typeof TachiyomiReadProgressV2DtoSchema>

export const ThumbnailBookDtoSchema = z
  .object({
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
  .meta({ ref: 'ThumbnailBookDto' })

export type ThumbnailBookDto = z.infer<typeof ThumbnailBookDtoSchema>

export const ThumbnailReadListDtoSchema = z
  .object({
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
  .meta({ ref: 'ThumbnailReadListDto' })

export type ThumbnailReadListDto = z.infer<typeof ThumbnailReadListDtoSchema>

export const ThumbnailSeriesCollectionDtoSchema = z
  .object({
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
  .meta({ ref: 'ThumbnailSeriesCollectionDto' })

export type ThumbnailSeriesCollectionDto = z.infer<typeof ThumbnailSeriesCollectionDtoSchema>

export const ThumbnailSeriesDtoSchema = z
  .object({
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
  .meta({ ref: 'ThumbnailSeriesDto' })

export type ThumbnailSeriesDto = z.infer<typeof ThumbnailSeriesDtoSchema>

export const TransientBookDtoSchema = z
  .object({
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
  .meta({ ref: 'TransientBookDto' })

export type TransientBookDto = z.infer<typeof TransientBookDtoSchema>

export const UserCreationDtoSchema = z
  .object({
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
  .meta({ ref: 'UserCreationDto' })

export type UserCreationDto = z.infer<typeof UserCreationDtoSchema>

export const UserDtoSchema = z
  .object({
    ageRestriction: AgeRestrictionDtoSchema.exactOptional(),
    email: z.string(),
    id: z.string(),
    labelsAllow: z.array(z.string()).refine((val) => new Set(val).size === val.length),
    labelsExclude: z.array(z.string()).refine((val) => new Set(val).size === val.length),
    roles: z.array(z.string()).refine((val) => new Set(val).size === val.length),
    sharedAllLibraries: z.boolean(),
    sharedLibrariesIds: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'UserDto' })

export type UserDto = z.infer<typeof UserDtoSchema>

export const UserUpdateDtoSchema = z
  .object({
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
  .meta({ ref: 'UserUpdateDto' })

export type UserUpdateDto = z.infer<typeof UserUpdateDtoSchema>

export const ViolationSchema = z
  .object({ fieldName: z.string().exactOptional(), message: z.string().exactOptional() })
  .meta({ ref: 'Violation' })

export type Violation = z.infer<typeof ViolationSchema>

export const ValidationErrorResponseSchema = z
  .object({ violations: z.array(ViolationSchema) })
  .meta({ ref: 'ValidationErrorResponse' })

export type ValidationErrorResponse = z.infer<typeof ValidationErrorResponseSchema>

export const WPLinkDtoSchema = z
  .object({
    height: z.int32().exactOptional(),
    href: z.string().exactOptional(),
    properties: z.record(z.string(), z.record(z.string(), z.any())),
    rel: z.string().exactOptional(),
    templated: z.boolean().exactOptional(),
    title: z.string().exactOptional(),
    type: z.string().exactOptional(),
    width: z.int32().exactOptional(),
  })
  .meta({ ref: 'WPLinkDto' })

export type WPLinkDto = z.infer<typeof WPLinkDtoSchema>

export const WPContributorDtoSchema = z
  .object({
    links: z.array(WPLinkDtoSchema),
    name: z.string(),
    position: z.float32().exactOptional(),
  })
  .meta({ ref: 'WPContributorDto' })

export type WPContributorDto = z.infer<typeof WPContributorDtoSchema>

export const WPBelongsToDtoSchema = z
  .object({ collection: z.array(WPContributorDtoSchema), series: z.array(WPContributorDtoSchema) })
  .meta({ ref: 'WPBelongsToDto' })

export type WPBelongsToDto = z.infer<typeof WPBelongsToDtoSchema>

export const WPMetadataDtoSchema = z
  .object({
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
  .meta({ ref: 'WPMetadataDto' })

export type WPMetadataDto = z.infer<typeof WPMetadataDtoSchema>

export const WPPublicationDtoSchema = z
  .object({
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
  .meta({ ref: 'WPPublicationDto' })

export type WPPublicationDto = z.infer<typeof WPPublicationDtoSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
