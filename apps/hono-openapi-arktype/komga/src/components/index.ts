import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AgeRestrictionDtoSchema = type({
  age: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  restriction: "'ALLOW_ONLY' | 'EXCLUDE'",
}).configure({ ref: 'AgeRestrictionDto' })

export type AgeRestrictionDto = typeof AgeRestrictionDtoSchema.infer

export const AgeRestrictionUpdateDtoSchema = type({
  age: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  restriction: "'ALLOW_ONLY' | 'EXCLUDE' | 'NONE'",
}).configure({ ref: 'AgeRestrictionUpdateDto' })

export type AgeRestrictionUpdateDto = typeof AgeRestrictionUpdateDtoSchema.infer

export const AlternateTitleDtoSchema = type({ label: 'string', title: 'string' }).configure({
  ref: 'AlternateTitleDto',
})

export type AlternateTitleDto = typeof AlternateTitleDtoSchema.infer

export const AlternateTitleUpdateDtoSchema = type({
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  title: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'AlternateTitleUpdateDto' })

export type AlternateTitleUpdateDto = typeof AlternateTitleUpdateDtoSchema.infer

export const ApiKeyDtoSchema = type({
  comment: 'string',
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  key: 'string',
  lastModifiedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  userId: 'string',
}).configure({ ref: 'ApiKeyDto' })

export type ApiKeyDto = typeof ApiKeyDtoSchema.infer

export const ApiKeyRequestDtoSchema = type({
  comment: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'ApiKeyRequestDto' })

export type ApiKeyRequestDto = typeof ApiKeyRequestDtoSchema.infer

export const AuthenticationActivityDtoSchema = type({
  'apiKeyComment?': 'string',
  'apiKeyId?': 'string',
  dateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email?': 'string',
  'error?': 'string',
  'ip?': 'string',
  'source?': 'string',
  success: 'boolean',
  'userAgent?': 'string',
  'userId?': 'string',
}).configure({ ref: 'AuthenticationActivityDto' })

export type AuthenticationActivityDto = typeof AuthenticationActivityDtoSchema.infer

export const AuthorDtoSchema = type({ name: 'string', role: 'string' }).configure({
  ref: 'AuthorDto',
})

export type AuthorDto = typeof AuthorDtoSchema.infer

export const AuthorUpdateDtoSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  role: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'AuthorUpdateDto' })

export type AuthorUpdateDto = typeof AuthorUpdateDtoSchema.infer

export const MediaDtoSchema = type({
  comment: 'string',
  epubDivinaCompatible: 'boolean',
  epubIsKepub: 'boolean',
  mediaProfile: 'string',
  mediaType: 'string',
  pagesCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  status: 'string',
}).configure({ ref: 'MediaDto' })

export type MediaDto = typeof MediaDtoSchema.infer

export const WebLinkDtoSchema = type({ label: 'string', url: 'string' }).configure({
  ref: 'WebLinkDto',
})

export type WebLinkDto = typeof WebLinkDtoSchema.infer

export const NotableEntityDtoSchema = type({ kind: 'string', name: 'string' }).configure({
  ref: 'NotableEntityDto',
})

export type NotableEntityDto = typeof NotableEntityDtoSchema.infer

export const BookMetadataDtoSchema = type({
  authors: type(AuthorDtoSchema).array(),
  authorsLock: 'boolean',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  isbn: 'string',
  isbnLock: 'boolean',
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  links: type(WebLinkDtoSchema).array(),
  linksLock: 'boolean',
  notableEntities: type(NotableEntityDtoSchema).array(),
  notableEntitiesLock: 'boolean',
  number: 'string',
  numberLock: 'boolean',
  numberSort: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  numberSortLock: 'boolean',
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  releaseDateLock: 'boolean',
  summary: 'string',
  summaryLock: 'boolean',
  tags: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  tagsLock: 'boolean',
  title: 'string',
  titleLock: 'boolean',
}).configure({ ref: 'BookMetadataDto' })

export type BookMetadataDto = typeof BookMetadataDtoSchema.infer

export const ReadProgressDtoSchema = type({
  completed: 'boolean',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deviceId: 'string',
  deviceName: 'string',
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  readDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ReadProgressDto' })

export type ReadProgressDto = typeof ReadProgressDtoSchema.infer

export const BookDtoSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted: 'boolean',
  fileHash: 'string',
  fileLastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  libraryId: 'string',
  media: MediaDtoSchema,
  metadata: BookMetadataDtoSchema,
  name: 'string',
  number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  oneshot: 'boolean',
  'readProgress?': ReadProgressDtoSchema,
  seriesId: 'string',
  seriesTitle: 'string',
  size: 'string',
  sizeBytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  url: 'string',
}).configure({ ref: 'BookDto' })

export type BookDto = typeof BookDtoSchema.infer

export const BookImportDtoSchema = type({
  'destinationName?': 'string',
  seriesId: 'string',
  sourceFile: 'string',
  'upgradeBookId?': 'string',
}).configure({ ref: 'BookImportDto' })

export type BookImportDto = typeof BookImportDtoSchema.infer

export const BookImportBatchDtoSchema = type({
  books: type(BookImportDtoSchema).array(),
  copyMode: "'MOVE' | 'COPY' | 'HARDLINK'",
}).configure({ ref: 'BookImportBatchDto' })

export type BookImportBatchDto = typeof BookImportBatchDtoSchema.infer

export const BookMetadataAggregationDtoSchema = type({
  authors: type(AuthorDtoSchema).array(),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  notableEntities: type(NotableEntityDtoSchema).array(),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  summary: 'string',
  summaryNumber: 'string',
  tags: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).configure({ ref: 'BookMetadataAggregationDto' })

export type BookMetadataAggregationDto = typeof BookMetadataAggregationDtoSchema.infer

export const WebLinkUpdateDtoSchema = type({
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'url?': 'string',
}).configure({ ref: 'WebLinkUpdateDto' })

export type WebLinkUpdateDto = typeof WebLinkUpdateDtoSchema.infer

export const NotableEntityUpdateDtoSchema = type({
  kind: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'NotableEntityUpdateDto' })

export type NotableEntityUpdateDto = typeof NotableEntityUpdateDtoSchema.infer

export const BookMetadataUpdateDtoSchema = type({
  'authors?': type(AuthorUpdateDtoSchema).array(),
  'authorsLock?': 'boolean',
  'isbn?': 'string',
  'isbnLock?': 'boolean',
  'links?': type(WebLinkUpdateDtoSchema).array(),
  'linksLock?': 'boolean',
  'notableEntities?': type(NotableEntityUpdateDtoSchema).array(),
  'notableEntitiesLock?': 'boolean',
  'number?': 'string',
  'numberLock?': 'boolean',
  'numberSort?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'numberSortLock?': 'boolean',
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'releaseDateLock?': 'boolean',
  'summary?': 'string',
  'summaryLock?': 'boolean',
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tagsLock?': 'boolean',
  'title?': 'string',
  'titleLock?': 'boolean',
})
  .describe(
    "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
  )
  .configure({ ref: 'BookMetadataUpdateDto' })

export type BookMetadataUpdateDto = typeof BookMetadataUpdateDtoSchema.infer

export const SearchOperatorIsSchema = type({ value: 'unknown' }).configure({
  ref: 'SearchOperatorIs',
})

export type SearchOperatorIs = typeof SearchOperatorIsSchema.infer

export const SearchOperatorIsNotSchema = type({ value: 'unknown' }).configure({
  ref: 'SearchOperatorIsNot',
})

export type SearchOperatorIsNot = typeof SearchOperatorIsNotSchema.infer

export const SearchOperatorEqualityStringSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
)
  .or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))
  .configure({ ref: 'SearchOperatorEqualityString' })

export type SearchOperatorEqualityString = typeof SearchOperatorEqualityStringSchema.infer

export const SearchConditionLibraryIdSchema = type({
  libraryId: SearchOperatorEqualityStringSchema,
}).configure({ ref: 'SearchConditionLibraryId' })

export type SearchConditionLibraryId = typeof SearchConditionLibraryIdSchema.infer

export const SearchConditionReadListIdSchema = type({
  readListId: SearchOperatorEqualityStringSchema,
}).configure({ ref: 'SearchConditionReadListId' })

export type SearchConditionReadListId = typeof SearchConditionReadListIdSchema.infer

export const SearchConditionSeriesIdSchema = type({
  seriesId: SearchOperatorEqualityStringSchema,
}).configure({ ref: 'SearchConditionSeriesId' })

export type SearchConditionSeriesId = typeof SearchConditionSeriesIdSchema.infer

export const SearchOperatorBooleanSchema = scope({
  SearchOperatorBooleanSchemaBase: { operator: 'string' },
  SearchOperatorIsFalseSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorIsTrueSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorBooleanSchema: [
    ['SearchOperatorIsTrueSchema', '&', { operator: "'isTrue'" }],
    '|',
    ['SearchOperatorIsFalseSchema', '&', { operator: "'isFalse'" }],
  ],
})
  .export()
  .SearchOperatorBooleanSchema.configure({ ref: 'SearchOperatorBoolean' })

export type SearchOperatorBoolean = typeof SearchOperatorBooleanSchema.infer

export const SearchOperatorIsTrueSchema = scope({
  SearchOperatorBooleanSchemaBase: { operator: 'string' },
  SearchOperatorIsFalseSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorIsTrueSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorBooleanSchema: [
    ['SearchOperatorIsTrueSchema', '&', { operator: "'isTrue'" }],
    '|',
    ['SearchOperatorIsFalseSchema', '&', { operator: "'isFalse'" }],
  ],
})
  .export()
  .SearchOperatorIsTrueSchema.configure({ ref: 'SearchOperatorIsTrue' })

export type SearchOperatorIsTrue = typeof SearchOperatorIsTrueSchema.infer

export const SearchOperatorIsFalseSchema = scope({
  SearchOperatorBooleanSchemaBase: { operator: 'string' },
  SearchOperatorIsFalseSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorIsTrueSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorBooleanSchema: [
    ['SearchOperatorIsTrueSchema', '&', { operator: "'isTrue'" }],
    '|',
    ['SearchOperatorIsFalseSchema', '&', { operator: "'isFalse'" }],
  ],
})
  .export()
  .SearchOperatorIsFalseSchema.configure({ ref: 'SearchOperatorIsFalse' })

export type SearchOperatorIsFalse = typeof SearchOperatorIsFalseSchema.infer

export const SearchConditionDeletedSchema = type({
  deleted: SearchOperatorBooleanSchema,
}).configure({ ref: 'SearchConditionDeleted' })

export type SearchConditionDeleted = typeof SearchConditionDeletedSchema.infer

export const SearchConditionOneShotSchema = type({
  oneShot: SearchOperatorBooleanSchema,
}).configure({ ref: 'SearchConditionOneShot' })

export type SearchConditionOneShot = typeof SearchConditionOneShotSchema.infer

export const SearchOperatorBeginsWithSchema = type({ value: 'string' }).configure({
  ref: 'SearchOperatorBeginsWith',
})

export type SearchOperatorBeginsWith = typeof SearchOperatorBeginsWithSchema.infer

export const SearchOperatorDoesNotBeginWithSchema = type({ value: 'string' }).configure({
  ref: 'SearchOperatorDoesNotBeginWith',
})

export type SearchOperatorDoesNotBeginWith = typeof SearchOperatorDoesNotBeginWithSchema.infer

export const SearchOperatorContainsSchema = type({ value: 'string' }).configure({
  ref: 'SearchOperatorContains',
})

export type SearchOperatorContains = typeof SearchOperatorContainsSchema.infer

export const SearchOperatorDoesNotContainSchema = type({ value: 'string' }).configure({
  ref: 'SearchOperatorDoesNotContain',
})

export type SearchOperatorDoesNotContain = typeof SearchOperatorDoesNotContainSchema.infer

export const SearchOperatorEndsWithSchema = type({ value: 'string' }).configure({
  ref: 'SearchOperatorEndsWith',
})

export type SearchOperatorEndsWith = typeof SearchOperatorEndsWithSchema.infer

export const SearchOperatorDoesNotEndWithSchema = type({ value: 'string' }).configure({
  ref: 'SearchOperatorDoesNotEndWith',
})

export type SearchOperatorDoesNotEndWith = typeof SearchOperatorDoesNotEndWithSchema.infer

export const SearchOperatorStringSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(type(SearchOperatorBeginsWithSchema).and({ operator: "'beginsWith'" })).or(
              type(SearchOperatorDoesNotBeginWithSchema).and({ operator: "'doesNotBeginWith'" }),
            ),
          ).or(type(SearchOperatorContainsSchema).and({ operator: "'contains'" })),
        ).or(type(SearchOperatorDoesNotContainSchema).and({ operator: "'doesNotContain'" })),
      ).or(type(SearchOperatorEndsWithSchema).and({ operator: "'endsWith'" })),
    ).or(type(SearchOperatorDoesNotEndWithSchema).and({ operator: "'doesNotEndWith'" })),
  ).or(type(SearchOperatorIsSchema).and({ operator: "'is'" })),
)
  .or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))
  .configure({ ref: 'SearchOperatorString' })

export type SearchOperatorString = typeof SearchOperatorStringSchema.infer

export const SearchConditionTitleSchema = type({ title: SearchOperatorStringSchema }).configure({
  ref: 'SearchConditionTitle',
})

export type SearchConditionTitle = typeof SearchConditionTitleSchema.infer

export const SearchOperatorBeforeSchema = type({
  dateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'SearchOperatorBefore' })

export type SearchOperatorBefore = typeof SearchOperatorBeforeSchema.infer

export const SearchOperatorAfterSchema = type({
  dateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'SearchOperatorAfter' })

export type SearchOperatorAfter = typeof SearchOperatorAfterSchema.infer

export const SearchOperatorIsInTheLastSchema = type({ duration: 'string' }).configure({
  ref: 'SearchOperatorIsInTheLast',
})

export type SearchOperatorIsInTheLast = typeof SearchOperatorIsInTheLastSchema.infer

export const SearchOperatorIsNotInTheLastSchema = type({ duration: 'string' }).configure({
  ref: 'SearchOperatorIsNotInTheLast',
})

export type SearchOperatorIsNotInTheLast = typeof SearchOperatorIsNotInTheLastSchema.infer

export const SearchOperatorDateSchema = scope({
  SearchOperatorBeforeSchema: SearchOperatorBeforeSchema,
  SearchOperatorAfterSchema: SearchOperatorAfterSchema,
  SearchOperatorIsInTheLastSchema: SearchOperatorIsInTheLastSchema,
  SearchOperatorIsNotInTheLastSchema: SearchOperatorIsNotInTheLastSchema,
  SearchOperatorDateSchemaBase: { operator: 'string' },
  SearchOperatorIsNotNullSchema: 'SearchOperatorDateSchemaBase',
  SearchOperatorIsNullSchema: 'SearchOperatorDateSchemaBase',
  SearchOperatorDateSchema: [
    [
      [
        [
          [
            ['SearchOperatorBeforeSchema', '&', { operator: "'before'" }],
            '|',
            ['SearchOperatorAfterSchema', '&', { operator: "'after'" }],
          ],
          '|',
          ['SearchOperatorIsInTheLastSchema', '&', { operator: "'isInTheLast'" }],
        ],
        '|',
        ['SearchOperatorIsNotInTheLastSchema', '&', { operator: "'isNotInTheLast'" }],
      ],
      '|',
      ['SearchOperatorIsNullSchema', '&', { operator: "'isNull'" }],
    ],
    '|',
    ['SearchOperatorIsNotNullSchema', '&', { operator: "'isNotNull'" }],
  ],
})
  .export()
  .SearchOperatorDateSchema.configure({ ref: 'SearchOperatorDate' })

export type SearchOperatorDate = typeof SearchOperatorDateSchema.infer

export const SearchOperatorIsNullSchema = scope({
  SearchOperatorBeforeSchema: SearchOperatorBeforeSchema,
  SearchOperatorAfterSchema: SearchOperatorAfterSchema,
  SearchOperatorIsInTheLastSchema: SearchOperatorIsInTheLastSchema,
  SearchOperatorIsNotInTheLastSchema: SearchOperatorIsNotInTheLastSchema,
  SearchOperatorDateSchemaBase: { operator: 'string' },
  SearchOperatorIsNotNullSchema: 'SearchOperatorDateSchemaBase',
  SearchOperatorIsNullSchema: 'SearchOperatorDateSchemaBase',
  SearchOperatorDateSchema: [
    [
      [
        [
          [
            ['SearchOperatorBeforeSchema', '&', { operator: "'before'" }],
            '|',
            ['SearchOperatorAfterSchema', '&', { operator: "'after'" }],
          ],
          '|',
          ['SearchOperatorIsInTheLastSchema', '&', { operator: "'isInTheLast'" }],
        ],
        '|',
        ['SearchOperatorIsNotInTheLastSchema', '&', { operator: "'isNotInTheLast'" }],
      ],
      '|',
      ['SearchOperatorIsNullSchema', '&', { operator: "'isNull'" }],
    ],
    '|',
    ['SearchOperatorIsNotNullSchema', '&', { operator: "'isNotNull'" }],
  ],
})
  .export()
  .SearchOperatorIsNullSchema.configure({ ref: 'SearchOperatorIsNull' })

export type SearchOperatorIsNull = typeof SearchOperatorIsNullSchema.infer

export const SearchOperatorIsNotNullSchema = scope({
  SearchOperatorBeforeSchema: SearchOperatorBeforeSchema,
  SearchOperatorAfterSchema: SearchOperatorAfterSchema,
  SearchOperatorIsInTheLastSchema: SearchOperatorIsInTheLastSchema,
  SearchOperatorIsNotInTheLastSchema: SearchOperatorIsNotInTheLastSchema,
  SearchOperatorDateSchemaBase: { operator: 'string' },
  SearchOperatorIsNotNullSchema: 'SearchOperatorDateSchemaBase',
  SearchOperatorIsNullSchema: 'SearchOperatorDateSchemaBase',
  SearchOperatorDateSchema: [
    [
      [
        [
          [
            ['SearchOperatorBeforeSchema', '&', { operator: "'before'" }],
            '|',
            ['SearchOperatorAfterSchema', '&', { operator: "'after'" }],
          ],
          '|',
          ['SearchOperatorIsInTheLastSchema', '&', { operator: "'isInTheLast'" }],
        ],
        '|',
        ['SearchOperatorIsNotInTheLastSchema', '&', { operator: "'isNotInTheLast'" }],
      ],
      '|',
      ['SearchOperatorIsNullSchema', '&', { operator: "'isNull'" }],
    ],
    '|',
    ['SearchOperatorIsNotNullSchema', '&', { operator: "'isNotNull'" }],
  ],
})
  .export()
  .SearchOperatorIsNotNullSchema.configure({ ref: 'SearchOperatorIsNotNull' })

export type SearchOperatorIsNotNull = typeof SearchOperatorIsNotNullSchema.infer

export const SearchConditionReleaseDateSchema = type({
  releaseDate: SearchOperatorDateSchema,
}).configure({ ref: 'SearchConditionReleaseDate' })

export type SearchConditionReleaseDate = typeof SearchConditionReleaseDateSchema.infer

export const SearchOperatorGreaterThanSchema = type({ value: 'unknown' }).configure({
  ref: 'SearchOperatorGreaterThan',
})

export type SearchOperatorGreaterThan = typeof SearchOperatorGreaterThanSchema.infer

export const SearchOperatorLessThanSchema = type({ value: 'unknown' }).configure({
  ref: 'SearchOperatorLessThan',
})

export type SearchOperatorLessThan = typeof SearchOperatorLessThanSchema.infer

export const SearchOperatorEqualityNullableStringSchema = scope({
  SearchOperatorIsSchema: SearchOperatorIsSchema,
  SearchOperatorIsNotSchema: SearchOperatorIsNotSchema,
  SearchOperatorGreaterThanSchema: SearchOperatorGreaterThanSchema,
  SearchOperatorLessThanSchema: SearchOperatorLessThanSchema,
  SearchOperatorEqualityNullableStringSchemaBase: { operator: 'string' },
  SearchOperatorNumericNullableIntegerSchemaBase: { operator: 'string' },
  SearchOperatorIsNotNullTSchema:
    'SearchOperatorNumericNullableIntegerSchemaBase & SearchOperatorEqualityNullableStringSchemaBase',
  SearchOperatorIsNullTSchema:
    'SearchOperatorNumericNullableIntegerSchemaBase & SearchOperatorEqualityNullableStringSchemaBase',
  SearchOperatorEqualityNullableStringSchema: [
    [
      [
        ['SearchOperatorIsSchema', '&', { operator: "'is'" }],
        '|',
        ['SearchOperatorIsNotSchema', '&', { operator: "'isNot'" }],
      ],
      '|',
      ['SearchOperatorIsNullTSchema', '&', { operator: "'isNull'" }],
    ],
    '|',
    ['SearchOperatorIsNotNullTSchema', '&', { operator: "'isNotNull'" }],
  ],
  SearchOperatorNumericNullableIntegerSchema: [
    [
      [
        [
          [
            ['SearchOperatorGreaterThanSchema', '&', { operator: "'greaterThan'" }],
            '|',
            ['SearchOperatorLessThanSchema', '&', { operator: "'lessThan'" }],
          ],
          '|',
          ['SearchOperatorIsNullTSchema', '&', { operator: "'isNull'" }],
        ],
        '|',
        ['SearchOperatorIsNotNullTSchema', '&', { operator: "'isNotNull'" }],
      ],
      '|',
      ['SearchOperatorIsSchema', '&', { operator: "'is'" }],
    ],
    '|',
    ['SearchOperatorIsNotSchema', '&', { operator: "'isNot'" }],
  ],
})
  .export()
  .SearchOperatorEqualityNullableStringSchema.configure({
    ref: 'SearchOperatorEqualityNullableString',
  })

export type SearchOperatorEqualityNullableString =
  typeof SearchOperatorEqualityNullableStringSchema.infer

export const SearchOperatorIsNullTSchema = scope({
  SearchOperatorIsSchema: SearchOperatorIsSchema,
  SearchOperatorIsNotSchema: SearchOperatorIsNotSchema,
  SearchOperatorGreaterThanSchema: SearchOperatorGreaterThanSchema,
  SearchOperatorLessThanSchema: SearchOperatorLessThanSchema,
  SearchOperatorEqualityNullableStringSchemaBase: { operator: 'string' },
  SearchOperatorNumericNullableIntegerSchemaBase: { operator: 'string' },
  SearchOperatorIsNotNullTSchema:
    'SearchOperatorNumericNullableIntegerSchemaBase & SearchOperatorEqualityNullableStringSchemaBase',
  SearchOperatorIsNullTSchema:
    'SearchOperatorNumericNullableIntegerSchemaBase & SearchOperatorEqualityNullableStringSchemaBase',
  SearchOperatorEqualityNullableStringSchema: [
    [
      [
        ['SearchOperatorIsSchema', '&', { operator: "'is'" }],
        '|',
        ['SearchOperatorIsNotSchema', '&', { operator: "'isNot'" }],
      ],
      '|',
      ['SearchOperatorIsNullTSchema', '&', { operator: "'isNull'" }],
    ],
    '|',
    ['SearchOperatorIsNotNullTSchema', '&', { operator: "'isNotNull'" }],
  ],
  SearchOperatorNumericNullableIntegerSchema: [
    [
      [
        [
          [
            ['SearchOperatorGreaterThanSchema', '&', { operator: "'greaterThan'" }],
            '|',
            ['SearchOperatorLessThanSchema', '&', { operator: "'lessThan'" }],
          ],
          '|',
          ['SearchOperatorIsNullTSchema', '&', { operator: "'isNull'" }],
        ],
        '|',
        ['SearchOperatorIsNotNullTSchema', '&', { operator: "'isNotNull'" }],
      ],
      '|',
      ['SearchOperatorIsSchema', '&', { operator: "'is'" }],
    ],
    '|',
    ['SearchOperatorIsNotSchema', '&', { operator: "'isNot'" }],
  ],
})
  .export()
  .SearchOperatorIsNullTSchema.configure({ ref: 'SearchOperatorIsNullT' })

export type SearchOperatorIsNullT = typeof SearchOperatorIsNullTSchema.infer

export const SearchOperatorNumericNullableIntegerSchema = scope({
  SearchOperatorIsSchema: SearchOperatorIsSchema,
  SearchOperatorIsNotSchema: SearchOperatorIsNotSchema,
  SearchOperatorGreaterThanSchema: SearchOperatorGreaterThanSchema,
  SearchOperatorLessThanSchema: SearchOperatorLessThanSchema,
  SearchOperatorEqualityNullableStringSchemaBase: { operator: 'string' },
  SearchOperatorNumericNullableIntegerSchemaBase: { operator: 'string' },
  SearchOperatorIsNotNullTSchema:
    'SearchOperatorNumericNullableIntegerSchemaBase & SearchOperatorEqualityNullableStringSchemaBase',
  SearchOperatorIsNullTSchema:
    'SearchOperatorNumericNullableIntegerSchemaBase & SearchOperatorEqualityNullableStringSchemaBase',
  SearchOperatorEqualityNullableStringSchema: [
    [
      [
        ['SearchOperatorIsSchema', '&', { operator: "'is'" }],
        '|',
        ['SearchOperatorIsNotSchema', '&', { operator: "'isNot'" }],
      ],
      '|',
      ['SearchOperatorIsNullTSchema', '&', { operator: "'isNull'" }],
    ],
    '|',
    ['SearchOperatorIsNotNullTSchema', '&', { operator: "'isNotNull'" }],
  ],
  SearchOperatorNumericNullableIntegerSchema: [
    [
      [
        [
          [
            ['SearchOperatorGreaterThanSchema', '&', { operator: "'greaterThan'" }],
            '|',
            ['SearchOperatorLessThanSchema', '&', { operator: "'lessThan'" }],
          ],
          '|',
          ['SearchOperatorIsNullTSchema', '&', { operator: "'isNull'" }],
        ],
        '|',
        ['SearchOperatorIsNotNullTSchema', '&', { operator: "'isNotNull'" }],
      ],
      '|',
      ['SearchOperatorIsSchema', '&', { operator: "'is'" }],
    ],
    '|',
    ['SearchOperatorIsNotSchema', '&', { operator: "'isNot'" }],
  ],
})
  .export()
  .SearchOperatorNumericNullableIntegerSchema.configure({
    ref: 'SearchOperatorNumericNullableInteger',
  })

export type SearchOperatorNumericNullableInteger =
  typeof SearchOperatorNumericNullableIntegerSchema.infer

export const SearchOperatorIsNotNullTSchema = scope({
  SearchOperatorIsSchema: SearchOperatorIsSchema,
  SearchOperatorIsNotSchema: SearchOperatorIsNotSchema,
  SearchOperatorGreaterThanSchema: SearchOperatorGreaterThanSchema,
  SearchOperatorLessThanSchema: SearchOperatorLessThanSchema,
  SearchOperatorEqualityNullableStringSchemaBase: { operator: 'string' },
  SearchOperatorNumericNullableIntegerSchemaBase: { operator: 'string' },
  SearchOperatorIsNotNullTSchema:
    'SearchOperatorNumericNullableIntegerSchemaBase & SearchOperatorEqualityNullableStringSchemaBase',
  SearchOperatorIsNullTSchema:
    'SearchOperatorNumericNullableIntegerSchemaBase & SearchOperatorEqualityNullableStringSchemaBase',
  SearchOperatorEqualityNullableStringSchema: [
    [
      [
        ['SearchOperatorIsSchema', '&', { operator: "'is'" }],
        '|',
        ['SearchOperatorIsNotSchema', '&', { operator: "'isNot'" }],
      ],
      '|',
      ['SearchOperatorIsNullTSchema', '&', { operator: "'isNull'" }],
    ],
    '|',
    ['SearchOperatorIsNotNullTSchema', '&', { operator: "'isNotNull'" }],
  ],
  SearchOperatorNumericNullableIntegerSchema: [
    [
      [
        [
          [
            ['SearchOperatorGreaterThanSchema', '&', { operator: "'greaterThan'" }],
            '|',
            ['SearchOperatorLessThanSchema', '&', { operator: "'lessThan'" }],
          ],
          '|',
          ['SearchOperatorIsNullTSchema', '&', { operator: "'isNull'" }],
        ],
        '|',
        ['SearchOperatorIsNotNullTSchema', '&', { operator: "'isNotNull'" }],
      ],
      '|',
      ['SearchOperatorIsSchema', '&', { operator: "'is'" }],
    ],
    '|',
    ['SearchOperatorIsNotSchema', '&', { operator: "'isNot'" }],
  ],
})
  .export()
  .SearchOperatorIsNotNullTSchema.configure({ ref: 'SearchOperatorIsNotNullT' })

export type SearchOperatorIsNotNullT = typeof SearchOperatorIsNotNullTSchema.infer

export const SearchConditionTagSchema = type({
  tag: SearchOperatorEqualityNullableStringSchema,
}).configure({ ref: 'SearchConditionTag' })

export type SearchConditionTag = typeof SearchConditionTagSchema.infer

export const SearchOperatorNumericTFloatSchema = type(
  type(
    type(type(SearchOperatorGreaterThanSchema).and({ operator: "'greaterThan'" })).or(
      type(SearchOperatorLessThanSchema).and({ operator: "'lessThan'" }),
    ),
  ).or(type(SearchOperatorIsSchema).and({ operator: "'is'" })),
)
  .or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))
  .configure({ ref: 'SearchOperatorNumericTFloat' })

export type SearchOperatorNumericTFloat = typeof SearchOperatorNumericTFloatSchema.infer

export const SearchConditionNumberSortSchema = type({
  numberSort: SearchOperatorNumericTFloatSchema,
}).configure({ ref: 'SearchConditionNumberSort' })

export type SearchConditionNumberSort = typeof SearchConditionNumberSortSchema.infer

export const SearchOperatorEqualityReadStatusSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
)
  .or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))
  .configure({ ref: 'SearchOperatorEqualityReadStatus' })

export type SearchOperatorEqualityReadStatus = typeof SearchOperatorEqualityReadStatusSchema.infer

export const SearchConditionReadStatusSchema = type({
  readStatus: SearchOperatorEqualityReadStatusSchema,
}).configure({ ref: 'SearchConditionReadStatus' })

export type SearchConditionReadStatus = typeof SearchConditionReadStatusSchema.infer

export const SearchOperatorEqualityStatusSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
)
  .or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))
  .configure({ ref: 'SearchOperatorEqualityStatus' })

export type SearchOperatorEqualityStatus = typeof SearchOperatorEqualityStatusSchema.infer

export const SearchConditionMediaStatusSchema = type({
  mediaStatus: SearchOperatorEqualityStatusSchema,
}).configure({ ref: 'SearchConditionMediaStatus' })

export type SearchConditionMediaStatus = typeof SearchConditionMediaStatusSchema.infer

export const SearchOperatorEqualityMediaProfileSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
)
  .or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))
  .configure({ ref: 'SearchOperatorEqualityMediaProfile' })

export type SearchOperatorEqualityMediaProfile =
  typeof SearchOperatorEqualityMediaProfileSchema.infer

export const SearchConditionMediaProfileSchema = type({
  mediaProfile: SearchOperatorEqualityMediaProfileSchema,
}).configure({ ref: 'SearchConditionMediaProfile' })

export type SearchConditionMediaProfile = typeof SearchConditionMediaProfileSchema.infer

export const SearchOperatorEqualityAuthorMatchSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
)
  .or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))
  .configure({ ref: 'SearchOperatorEqualityAuthorMatch' })

export type SearchOperatorEqualityAuthorMatch = typeof SearchOperatorEqualityAuthorMatchSchema.infer

export const SearchConditionAuthorSchema = type({
  author: SearchOperatorEqualityAuthorMatchSchema,
}).configure({ ref: 'SearchConditionAuthor' })

export type SearchConditionAuthor = typeof SearchConditionAuthorSchema.infer

export const SearchOperatorEqualityNotableEntityMatchSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
)
  .or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))
  .configure({ ref: 'SearchOperatorEqualityNotableEntityMatch' })

export type SearchOperatorEqualityNotableEntityMatch =
  typeof SearchOperatorEqualityNotableEntityMatchSchema.infer

export const SearchConditionNotableEntitySchema = type({
  notableEntity: SearchOperatorEqualityNotableEntityMatchSchema,
}).configure({ ref: 'SearchConditionNotableEntity' })

export type SearchConditionNotableEntity = typeof SearchConditionNotableEntitySchema.infer

export const SearchOperatorEqualityPosterMatchSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
)
  .or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))
  .configure({ ref: 'SearchOperatorEqualityPosterMatch' })

export type SearchOperatorEqualityPosterMatch = typeof SearchOperatorEqualityPosterMatchSchema.infer

export const SearchConditionPosterSchema = type({
  poster: SearchOperatorEqualityPosterMatchSchema,
}).configure({ ref: 'SearchConditionPoster' })

export type SearchConditionPoster = typeof SearchConditionPosterSchema.infer

export const SearchConditionBookSchema = scope({
  SearchConditionLibraryIdSchema: SearchConditionLibraryIdSchema,
  SearchConditionReadListIdSchema: SearchConditionReadListIdSchema,
  SearchConditionSeriesIdSchema: SearchConditionSeriesIdSchema,
  SearchConditionDeletedSchema: SearchConditionDeletedSchema,
  SearchConditionOneShotSchema: SearchConditionOneShotSchema,
  SearchConditionTitleSchema: SearchConditionTitleSchema,
  SearchConditionReleaseDateSchema: SearchConditionReleaseDateSchema,
  SearchConditionTagSchema: SearchConditionTagSchema,
  SearchConditionNumberSortSchema: SearchConditionNumberSortSchema,
  SearchConditionReadStatusSchema: SearchConditionReadStatusSchema,
  SearchConditionMediaStatusSchema: SearchConditionMediaStatusSchema,
  SearchConditionMediaProfileSchema: SearchConditionMediaProfileSchema,
  SearchConditionAuthorSchema: SearchConditionAuthorSchema,
  SearchConditionNotableEntitySchema: SearchConditionNotableEntitySchema,
  SearchConditionPosterSchema: SearchConditionPosterSchema,
  SearchConditionAnyOfBookSchema: { anyOf: 'SearchConditionBookSchema[]' },
  SearchConditionBookSchema: [
    'SearchConditionAnyOfBookSchema | SearchConditionAllOfBookSchema | SearchConditionLibraryIdSchema | SearchConditionReadListIdSchema | SearchConditionSeriesIdSchema | SearchConditionDeletedSchema | SearchConditionOneShotSchema | SearchConditionTitleSchema | SearchConditionReleaseDateSchema | SearchConditionTagSchema | SearchConditionNumberSortSchema | SearchConditionReadStatusSchema',
    '|',
    'SearchConditionMediaStatusSchema | SearchConditionMediaProfileSchema | SearchConditionAuthorSchema | SearchConditionNotableEntitySchema | SearchConditionPosterSchema',
  ],
  SearchConditionAllOfBookSchema: { allOf: 'SearchConditionBookSchema[]' },
})
  .export()
  .SearchConditionBookSchema.configure({ ref: 'SearchConditionBook' })

export type SearchConditionBook = typeof SearchConditionBookSchema.infer

export const SearchConditionAnyOfBookSchema = scope({
  SearchConditionLibraryIdSchema: SearchConditionLibraryIdSchema,
  SearchConditionReadListIdSchema: SearchConditionReadListIdSchema,
  SearchConditionSeriesIdSchema: SearchConditionSeriesIdSchema,
  SearchConditionDeletedSchema: SearchConditionDeletedSchema,
  SearchConditionOneShotSchema: SearchConditionOneShotSchema,
  SearchConditionTitleSchema: SearchConditionTitleSchema,
  SearchConditionReleaseDateSchema: SearchConditionReleaseDateSchema,
  SearchConditionTagSchema: SearchConditionTagSchema,
  SearchConditionNumberSortSchema: SearchConditionNumberSortSchema,
  SearchConditionReadStatusSchema: SearchConditionReadStatusSchema,
  SearchConditionMediaStatusSchema: SearchConditionMediaStatusSchema,
  SearchConditionMediaProfileSchema: SearchConditionMediaProfileSchema,
  SearchConditionAuthorSchema: SearchConditionAuthorSchema,
  SearchConditionNotableEntitySchema: SearchConditionNotableEntitySchema,
  SearchConditionPosterSchema: SearchConditionPosterSchema,
  SearchConditionAnyOfBookSchema: { anyOf: 'SearchConditionBookSchema[]' },
  SearchConditionBookSchema: [
    'SearchConditionAnyOfBookSchema | SearchConditionAllOfBookSchema | SearchConditionLibraryIdSchema | SearchConditionReadListIdSchema | SearchConditionSeriesIdSchema | SearchConditionDeletedSchema | SearchConditionOneShotSchema | SearchConditionTitleSchema | SearchConditionReleaseDateSchema | SearchConditionTagSchema | SearchConditionNumberSortSchema | SearchConditionReadStatusSchema',
    '|',
    'SearchConditionMediaStatusSchema | SearchConditionMediaProfileSchema | SearchConditionAuthorSchema | SearchConditionNotableEntitySchema | SearchConditionPosterSchema',
  ],
  SearchConditionAllOfBookSchema: { allOf: 'SearchConditionBookSchema[]' },
})
  .export()
  .SearchConditionAnyOfBookSchema.configure({ ref: 'SearchConditionAnyOfBook' })

export type SearchConditionAnyOfBook = typeof SearchConditionAnyOfBookSchema.infer

export const SearchConditionAllOfBookSchema = scope({
  SearchConditionLibraryIdSchema: SearchConditionLibraryIdSchema,
  SearchConditionReadListIdSchema: SearchConditionReadListIdSchema,
  SearchConditionSeriesIdSchema: SearchConditionSeriesIdSchema,
  SearchConditionDeletedSchema: SearchConditionDeletedSchema,
  SearchConditionOneShotSchema: SearchConditionOneShotSchema,
  SearchConditionTitleSchema: SearchConditionTitleSchema,
  SearchConditionReleaseDateSchema: SearchConditionReleaseDateSchema,
  SearchConditionTagSchema: SearchConditionTagSchema,
  SearchConditionNumberSortSchema: SearchConditionNumberSortSchema,
  SearchConditionReadStatusSchema: SearchConditionReadStatusSchema,
  SearchConditionMediaStatusSchema: SearchConditionMediaStatusSchema,
  SearchConditionMediaProfileSchema: SearchConditionMediaProfileSchema,
  SearchConditionAuthorSchema: SearchConditionAuthorSchema,
  SearchConditionNotableEntitySchema: SearchConditionNotableEntitySchema,
  SearchConditionPosterSchema: SearchConditionPosterSchema,
  SearchConditionAnyOfBookSchema: { anyOf: 'SearchConditionBookSchema[]' },
  SearchConditionBookSchema: [
    'SearchConditionAnyOfBookSchema | SearchConditionAllOfBookSchema | SearchConditionLibraryIdSchema | SearchConditionReadListIdSchema | SearchConditionSeriesIdSchema | SearchConditionDeletedSchema | SearchConditionOneShotSchema | SearchConditionTitleSchema | SearchConditionReleaseDateSchema | SearchConditionTagSchema | SearchConditionNumberSortSchema | SearchConditionReadStatusSchema',
    '|',
    'SearchConditionMediaStatusSchema | SearchConditionMediaProfileSchema | SearchConditionAuthorSchema | SearchConditionNotableEntitySchema | SearchConditionPosterSchema',
  ],
  SearchConditionAllOfBookSchema: { allOf: 'SearchConditionBookSchema[]' },
})
  .export()
  .SearchConditionAllOfBookSchema.configure({ ref: 'SearchConditionAllOfBook' })

export type SearchConditionAllOfBook = typeof SearchConditionAllOfBookSchema.infer

export const BookSearchSchema = type({
  'condition?': SearchConditionBookSchema,
  'fullTextSearch?': 'string',
}).configure({ ref: 'BookSearch' })

export type BookSearch = typeof BookSearchSchema.infer

export const ClaimStatusSchema = type({ isClaimed: 'boolean' }).configure({ ref: 'ClaimStatus' })

export type ClaimStatus = typeof ClaimStatusSchema.infer

export const ClientSettingDtoSchema = type({
  'allowUnauthorized?': 'boolean',
  value: 'string',
}).configure({ ref: 'ClientSettingDto' })

export type ClientSettingDto = typeof ClientSettingDtoSchema.infer

export const ClientSettingGlobalUpdateDtoSchema = type({
  allowUnauthorized: 'boolean',
  value: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'ClientSettingGlobalUpdateDto' })

export type ClientSettingGlobalUpdateDto = typeof ClientSettingGlobalUpdateDtoSchema.infer

export const ClientSettingUserUpdateDtoSchema = type({
  value: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'ClientSettingUserUpdateDto' })

export type ClientSettingUserUpdateDto = typeof ClientSettingUserUpdateDtoSchema.infer

export const CollectionCreationDtoSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  ordered: 'boolean',
  seriesIds: type('string[]').and(type('unknown[] >= 1')),
}).configure({ ref: 'CollectionCreationDto' })

export type CollectionCreationDto = typeof CollectionCreationDtoSchema.infer

export const CollectionDtoSchema = type({
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  filtered: 'boolean',
  id: 'string',
  lastModifiedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  ordered: 'boolean',
  seriesIds: 'string[]',
}).configure({ ref: 'CollectionDto' })

export type CollectionDto = typeof CollectionDtoSchema.infer

export const CollectionUpdateDtoSchema = type({
  'name?': 'string',
  'ordered?': 'boolean',
  'seriesIds?': 'string[]',
}).configure({ ref: 'CollectionUpdateDto' })

export type CollectionUpdateDto = typeof CollectionUpdateDtoSchema.infer

export const PathDtoSchema = type({ name: 'string', path: 'string', type: 'string' }).configure({
  ref: 'PathDto',
})

export type PathDto = typeof PathDtoSchema.infer

export const DirectoryListingDtoSchema = type({
  directories: type(PathDtoSchema).array(),
  files: type(PathDtoSchema).array(),
  'parent?': 'string',
}).configure({ ref: 'DirectoryListingDto' })

export type DirectoryListingDto = typeof DirectoryListingDtoSchema.infer

export const DirectoryRequestDtoSchema = type({ path: 'string', showFiles: 'boolean' }).configure({
  ref: 'DirectoryRequestDto',
})

export type DirectoryRequestDto = typeof DirectoryRequestDtoSchema.infer

export const GroupCountDtoSchema = type({
  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  group: 'string',
}).configure({ ref: 'GroupCountDto' })

export type GroupCountDto = typeof GroupCountDtoSchema.infer

export const HistoricalEventDtoSchema = type({
  'bookId?': 'string',
  id: 'string',
  properties: type({ '[string]': 'string' }),
  'seriesId?': 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: 'string',
}).configure({ ref: 'HistoricalEventDto' })

export type HistoricalEventDto = typeof HistoricalEventDtoSchema.infer

export const ItemAuthorDtoSchema = type({
  'name?': type('string').describe("Author's name"),
  'url?': type('string').describe('URL of a site owned by the author'),
}).configure({ ref: 'ItemAuthorDto' })

export type ItemAuthorDto = typeof ItemAuthorDtoSchema.infer

export const KomgaExtensionDtoSchema = type({
  read: type('boolean').describe(
    'Whether the current item has been marked read by the current user',
  ),
}).configure({ ref: 'KomgaExtensionDto' })

export type KomgaExtensionDto = typeof KomgaExtensionDtoSchema.infer

export const ItemDtoSchema = type({
  '_komga?': KomgaExtensionDtoSchema.describe('Additional fields for the item'),
  'author?': ItemAuthorDtoSchema.describe('Author of the item'),
  'content_html?': type('string').describe('HTML of the item'),
  'date_modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date in RFC 3339 format'),
  id: type('string').describe('Unique for that item for that feed over time'),
  'summary?': type('string').describe('A plain text sentence or two describing the item'),
  tags: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags describing the item'),
  'title?': type('string').describe('Plain text title'),
  'url?': type('string').describe('URL of the resource described by the item'),
}).configure({ ref: 'ItemDto' })

export type ItemDto = typeof ItemDtoSchema.infer

export const JsonFeedDtoSchema = type({
  'description?': type('string').describe('Provides more detail on what the feed is about'),
  'home_page_url?': type('string').describe('URL of the resource that the feed describes'),
  items: type(ItemDtoSchema).array(),
  title: type('string').describe('Name of the feed'),
  version: type('string').describe('URL of the version of the format the feed uses'),
}).configure({ ref: 'JsonFeedDto' })

export type JsonFeedDto = typeof JsonFeedDtoSchema.infer

export const LibraryCreationDtoSchema = type({
  analyzeDimensions: 'boolean',
  convertToCbz: 'boolean',
  emptyTrashAfterScan: 'boolean',
  hashFiles: 'boolean',
  hashKoreader: 'boolean',
  hashPages: 'boolean',
  importBarcodeIsbn: 'boolean',
  importComicInfoBook: 'boolean',
  importComicInfoCollection: 'boolean',
  importComicInfoReadList: 'boolean',
  importComicInfoSeries: 'boolean',
  importComicInfoSeriesAppendVolume: 'boolean',
  importEpubBook: 'boolean',
  importEpubSeries: 'boolean',
  importLocalArtwork: 'boolean',
  importMylarSeries: 'boolean',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'oneshotsDirectory?': 'string',
  repairExtensions: 'boolean',
  root: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  scanCbx: 'boolean',
  scanDirectoryExclusions: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  scanEpub: 'boolean',
  scanForceModifiedTime: 'boolean',
  scanInterval: "'DISABLED' | 'HOURLY' | 'EVERY_6H' | 'EVERY_12H' | 'DAILY' | 'WEEKLY'",
  scanOnStartup: 'boolean',
  scanPdf: 'boolean',
  seriesCover: "'FIRST' | 'FIRST_UNREAD_OR_FIRST' | 'FIRST_UNREAD_OR_LAST' | 'LAST'",
}).configure({ ref: 'LibraryCreationDto' })

export type LibraryCreationDto = typeof LibraryCreationDtoSchema.infer

export const LibraryDtoSchema = type({
  analyzeDimensions: 'boolean',
  convertToCbz: 'boolean',
  emptyTrashAfterScan: 'boolean',
  hashFiles: 'boolean',
  hashKoreader: 'boolean',
  hashPages: 'boolean',
  id: 'string',
  importBarcodeIsbn: 'boolean',
  importComicInfoBook: 'boolean',
  importComicInfoCollection: 'boolean',
  importComicInfoReadList: 'boolean',
  importComicInfoSeries: 'boolean',
  importComicInfoSeriesAppendVolume: 'boolean',
  importEpubBook: 'boolean',
  importEpubSeries: 'boolean',
  importLocalArtwork: 'boolean',
  importMylarSeries: 'boolean',
  name: 'string',
  'oneshotsDirectory?': 'string',
  repairExtensions: 'boolean',
  root: 'string',
  scanCbx: 'boolean',
  scanDirectoryExclusions: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  scanEpub: 'boolean',
  scanForceModifiedTime: 'boolean',
  scanInterval: "'DISABLED' | 'HOURLY' | 'EVERY_6H' | 'EVERY_12H' | 'DAILY' | 'WEEKLY'",
  scanOnStartup: 'boolean',
  scanPdf: 'boolean',
  seriesCover: "'FIRST' | 'FIRST_UNREAD_OR_FIRST' | 'FIRST_UNREAD_OR_LAST' | 'LAST'",
  unavailable: 'boolean',
}).configure({ ref: 'LibraryDto' })

export type LibraryDto = typeof LibraryDtoSchema.infer

export const LibraryUpdateDtoSchema = type({
  'analyzeDimensions?': 'boolean',
  'convertToCbz?': 'boolean',
  'emptyTrashAfterScan?': 'boolean',
  'hashFiles?': 'boolean',
  'hashKoreader?': 'boolean',
  'hashPages?': 'boolean',
  'importBarcodeIsbn?': 'boolean',
  'importComicInfoBook?': 'boolean',
  'importComicInfoCollection?': 'boolean',
  'importComicInfoReadList?': 'boolean',
  'importComicInfoSeries?': 'boolean',
  'importComicInfoSeriesAppendVolume?': 'boolean',
  'importEpubBook?': 'boolean',
  'importEpubSeries?': 'boolean',
  'importLocalArtwork?': 'boolean',
  'importMylarSeries?': 'boolean',
  'name?': 'string',
  'oneshotsDirectory?': 'string',
  'repairExtensions?': 'boolean',
  'root?': 'string',
  'scanCbx?': 'boolean',
  'scanDirectoryExclusions?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'scanEpub?': 'boolean',
  'scanForceModifiedTime?': 'boolean',
  'scanInterval?': "'DISABLED' | 'HOURLY' | 'EVERY_6H' | 'EVERY_12H' | 'DAILY' | 'WEEKLY'",
  'scanOnStartup?': 'boolean',
  'scanPdf?': 'boolean',
  'seriesCover?': "'FIRST' | 'FIRST_UNREAD_OR_FIRST' | 'FIRST_UNREAD_OR_LAST' | 'LAST'",
})
  .describe("Fields to update. You can omit fields you don't want to update.")
  .configure({ ref: 'LibraryUpdateDto' })

export type LibraryUpdateDto = typeof LibraryUpdateDtoSchema.infer

export const LocationSchema = type({
  fragments: 'string[]',
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'progression?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'totalProgression?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const MediaTypeSchema = type({
  'charset?': 'string',
  'concrete?': 'boolean',
  'parameters?': type({ '[string]': 'string' }),
  'qualityValue?': 'number',
  'subtype?': 'string',
  'subtypeSuffix?': 'string',
  'type?': 'string',
  'wildcardSubtype?': 'boolean',
  'wildcardType?': 'boolean',
}).configure({ ref: 'MediaType' })

export type MediaType = typeof MediaTypeSchema.infer

export const OAuth2ClientDtoSchema = type({ name: 'string', registrationId: 'string' }).configure({
  ref: 'OAuth2ClientDto',
})

export type OAuth2ClientDto = typeof OAuth2ClientDtoSchema.infer

export const SortObjectSchema = type({
  'empty?': 'boolean',
  'sorted?': 'boolean',
  'unsorted?': 'boolean',
}).configure({ ref: 'SortObject' })

export type SortObject = typeof SortObjectSchema.infer

export const PageableObjectSchema = type({
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'paged?': 'boolean',
  'sort?': SortObjectSchema,
  'unpaged?': 'boolean',
}).configure({ ref: 'PageableObject' })

export type PageableObject = typeof PageableObjectSchema.infer

export const PageAuthenticationActivityDtoSchema = type({
  'content?': type(AuthenticationActivityDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageAuthenticationActivityDto' })

export type PageAuthenticationActivityDto = typeof PageAuthenticationActivityDtoSchema.infer

export const PageAuthorDtoSchema = type({
  'content?': type(AuthorDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageAuthorDto' })

export type PageAuthorDto = typeof PageAuthorDtoSchema.infer

export const PageBookDtoSchema = type({
  'content?': type(BookDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageBookDto' })

export type PageBookDto = typeof PageBookDtoSchema.infer

export const PageCollectionDtoSchema = type({
  'content?': type(CollectionDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageCollectionDto' })

export type PageCollectionDto = typeof PageCollectionDtoSchema.infer

export const PageDtoSchema = type({
  fileName: 'string',
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  mediaType: 'string',
  number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  size: 'string',
  'sizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageDto' })

export type PageDto = typeof PageDtoSchema.infer

export const PageHashCreationDtoSchema = type({
  action: "'DELETE_AUTO' | 'DELETE_MANUAL' | 'IGNORE'",
  hash: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'PageHashCreationDto' })

export type PageHashCreationDto = typeof PageHashCreationDtoSchema.infer

export const PageHashKnownDtoSchema = type({
  action: "'DELETE_AUTO' | 'DELETE_MANUAL' | 'IGNORE'",
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleteCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  hash: 'string',
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  matchCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'PageHashKnownDto' })

export type PageHashKnownDto = typeof PageHashKnownDtoSchema.infer

export const PageHashMatchDtoSchema = type({
  bookId: 'string',
  fileName: 'string',
  fileSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  mediaType: 'string',
  pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  url: 'string',
}).configure({ ref: 'PageHashMatchDto' })

export type PageHashMatchDto = typeof PageHashMatchDtoSchema.infer

export const PageHashUnknownDtoSchema = type({
  hash: 'string',
  matchCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'PageHashUnknownDto' })

export type PageHashUnknownDto = typeof PageHashUnknownDtoSchema.infer

export const PageHistoricalEventDtoSchema = type({
  'content?': type(HistoricalEventDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageHistoricalEventDto' })

export type PageHistoricalEventDto = typeof PageHistoricalEventDtoSchema.infer

export const PageIntegerSchema = type({
  'content?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageInteger' })

export type PageInteger = typeof PageIntegerSchema.infer

export const PagePageHashKnownDtoSchema = type({
  'content?': type(PageHashKnownDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PagePageHashKnownDto' })

export type PagePageHashKnownDto = typeof PagePageHashKnownDtoSchema.infer

export const PagePageHashMatchDtoSchema = type({
  'content?': type(PageHashMatchDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PagePageHashMatchDto' })

export type PagePageHashMatchDto = typeof PagePageHashMatchDtoSchema.infer

export const PagePageHashUnknownDtoSchema = type({
  'content?': type(PageHashUnknownDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PagePageHashUnknownDto' })

export type PagePageHashUnknownDto = typeof PagePageHashUnknownDtoSchema.infer

export const ReadListDtoSchema = type({
  bookIds: 'string[]',
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  filtered: 'boolean',
  id: 'string',
  lastModifiedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  ordered: 'boolean',
  summary: 'string',
}).configure({ ref: 'ReadListDto' })

export type ReadListDto = typeof ReadListDtoSchema.infer

export const PageReadListDtoSchema = type({
  'content?': type(ReadListDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageReadListDto' })

export type PageReadListDto = typeof PageReadListDtoSchema.infer

export const PageResponseNotableEntityDtoSchema = type({
  content: type(NotableEntityDtoSchema)
    .array()
    .describe('List of items contained in the current page'),
  first: type('boolean').describe('Indicates if the current page is the first page'),
  last: type('boolean').describe('Indicates if the current page is the last page'),
  page: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Zero-based page index (0..N)',
  ),
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items requested per page',
  ),
  totalElements: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of elements across all pages'),
  totalPages: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of calculated pages',
  ),
})
  .describe('Paginated API response container')
  .configure({ ref: 'PageResponseNotableEntityDto' })

export type PageResponseNotableEntityDto = typeof PageResponseNotableEntityDtoSchema.infer

export const PageResponseStringSchema = type({
  content: type('string[]').describe('List of items contained in the current page'),
  first: type('boolean').describe('Indicates if the current page is the first page'),
  last: type('boolean').describe('Indicates if the current page is the last page'),
  page: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Zero-based page index (0..N)',
  ),
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items requested per page',
  ),
  totalElements: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of elements across all pages'),
  totalPages: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of calculated pages',
  ),
})
  .describe('Paginated API response container')
  .configure({ ref: 'PageResponseString' })

export type PageResponseString = typeof PageResponseStringSchema.infer

export const SeriesMetadataDtoSchema = type({
  'ageRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ageRatingLock: 'boolean',
  alternateTitles: type(AlternateTitleDtoSchema).array(),
  alternateTitlesLock: 'boolean',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  genres: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  genresLock: 'boolean',
  language: 'string',
  languageLock: 'boolean',
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  links: type(WebLinkDtoSchema).array(),
  linksLock: 'boolean',
  publisher: 'string',
  publisherLock: 'boolean',
  readingDirection: 'string',
  readingDirectionLock: 'boolean',
  sharingLabels: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  sharingLabelsLock: 'boolean',
  status: 'string',
  statusLock: 'boolean',
  summary: 'string',
  summaryLock: 'boolean',
  tags: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  tagsLock: 'boolean',
  title: 'string',
  titleLock: 'boolean',
  titleSort: 'string',
  titleSortLock: 'boolean',
  'totalBookCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalBookCountLock: 'boolean',
}).configure({ ref: 'SeriesMetadataDto' })

export type SeriesMetadataDto = typeof SeriesMetadataDtoSchema.infer

export const SeriesDtoSchema = type({
  booksCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksInProgressCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksMetadata: BookMetadataAggregationDtoSchema,
  booksReadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksUnreadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted: 'boolean',
  fileLastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  libraryId: 'string',
  metadata: SeriesMetadataDtoSchema,
  name: 'string',
  oneshot: 'boolean',
  url: 'string',
}).configure({ ref: 'SeriesDto' })

export type SeriesDto = typeof SeriesDtoSchema.infer

export const PageSeriesDtoSchema = type({
  'content?': type(SeriesDtoSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageSeriesDto' })

export type PageSeriesDto = typeof PageSeriesDtoSchema.infer

export const PageStringSchema = type({
  'content?': 'string[]',
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableObjectSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortObjectSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PageString' })

export type PageString = typeof PageStringSchema.infer

export const PasswordUpdateDtoSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'PasswordUpdateDto' })

export type PasswordUpdateDto = typeof PasswordUpdateDtoSchema.infer

export const R2DeviceSchema = type({ id: 'string', name: 'string' }).configure({ ref: 'R2Device' })

export type R2Device = typeof R2DeviceSchema.infer

export const TextSchema = type({
  'after?': 'string',
  'before?': 'string',
  'highlight?': 'string',
}).configure({ ref: 'Text' })

export type Text = typeof TextSchema.infer

export const R2LocatorSchema = type({
  href: 'string',
  'koboSpan?': 'string',
  'locations?': LocationSchema,
  'text?': TextSchema,
  'title?': 'string',
  type: 'string',
}).configure({ ref: 'R2Locator' })

export type R2Locator = typeof R2LocatorSchema.infer

export const R2PositionsSchema = type({
  positions: type(R2LocatorSchema).array(),
  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'R2Positions' })

export type R2Positions = typeof R2PositionsSchema.infer

export const R2ProgressionSchema = type({
  device: R2DeviceSchema,
  locator: R2LocatorSchema,
  modified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'R2Progression' })

export type R2Progression = typeof R2ProgressionSchema.infer

export const ReadListCreationDtoSchema = type({
  bookIds: type('string[]').and(type('unknown[] >= 1')),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  ordered: 'boolean',
  summary: 'string',
}).configure({ ref: 'ReadListCreationDto' })

export type ReadListCreationDto = typeof ReadListCreationDtoSchema.infer

export const ReadListMatchDtoSchema = type({ errorCode: 'string', name: 'string' }).configure({
  ref: 'ReadListMatchDto',
})

export type ReadListMatchDto = typeof ReadListMatchDtoSchema.infer

export const ReadListRequestBookDtoSchema = type({
  number: 'string',
  series: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).configure({ ref: 'ReadListRequestBookDto' })

export type ReadListRequestBookDto = typeof ReadListRequestBookDtoSchema.infer

export const ReadListRequestBookMatchBookDtoSchema = type({
  bookId: 'string',
  number: 'string',
  title: 'string',
}).configure({ ref: 'ReadListRequestBookMatchBookDto' })

export type ReadListRequestBookMatchBookDto = typeof ReadListRequestBookMatchBookDtoSchema.infer

export const ReadListRequestBookMatchSeriesDtoSchema = type({
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  seriesId: 'string',
  title: 'string',
}).configure({ ref: 'ReadListRequestBookMatchSeriesDto' })

export type ReadListRequestBookMatchSeriesDto = typeof ReadListRequestBookMatchSeriesDtoSchema.infer

export const ReadListRequestBookMatchDtoSchema = type({
  books: type(ReadListRequestBookMatchBookDtoSchema).array(),
  series: ReadListRequestBookMatchSeriesDtoSchema,
}).configure({ ref: 'ReadListRequestBookMatchDto' })

export type ReadListRequestBookMatchDto = typeof ReadListRequestBookMatchDtoSchema.infer

export const ReadListRequestBookMatchesDtoSchema = type({
  matches: type(ReadListRequestBookMatchDtoSchema).array(),
  request: ReadListRequestBookDtoSchema,
}).configure({ ref: 'ReadListRequestBookMatchesDto' })

export type ReadListRequestBookMatchesDto = typeof ReadListRequestBookMatchesDtoSchema.infer

export const ReadListRequestMatchDtoSchema = type({
  errorCode: 'string',
  readListMatch: ReadListMatchDtoSchema,
  requests: type(ReadListRequestBookMatchesDtoSchema).array(),
}).configure({ ref: 'ReadListRequestMatchDto' })

export type ReadListRequestMatchDto = typeof ReadListRequestMatchDtoSchema.infer

export const ReadListUpdateDtoSchema = type({
  'bookIds?': 'string[]',
  'name?': 'string',
  'ordered?': 'boolean',
  'summary?': 'string',
}).configure({ ref: 'ReadListUpdateDto' })

export type ReadListUpdateDto = typeof ReadListUpdateDtoSchema.infer

export const ReadProgressUpdateDtoSchema = type({
  'completed?': 'boolean',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})
  .describe(
    'page can be omitted if completed is set to true. completed can be omitted, and will be set accordingly depending on the page passed and the total number of pages in the book.',
  )
  .configure({ ref: 'ReadProgressUpdateDto' })

export type ReadProgressUpdateDto = typeof ReadProgressUpdateDtoSchema.infer

export const ReleaseDtoSchema = type({
  description: 'string',
  latest: 'boolean',
  preRelease: 'boolean',
  releaseDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string',
  version: 'string',
}).configure({ ref: 'ReleaseDto' })

export type ReleaseDto = typeof ReleaseDtoSchema.infer

export const ScanRequestDtoSchema = type({ path: 'string' }).configure({ ref: 'ScanRequestDto' })

export type ScanRequestDto = typeof ScanRequestDtoSchema.infer

export const SearchConditionAgeRatingSchema = type({
  ageRating: SearchOperatorNumericNullableIntegerSchema,
}).configure({ ref: 'SearchConditionAgeRating' })

export type SearchConditionAgeRating = typeof SearchConditionAgeRatingSchema.infer

export const SearchConditionCollectionIdSchema = type({
  collectionId: SearchOperatorEqualityStringSchema,
}).configure({ ref: 'SearchConditionCollectionId' })

export type SearchConditionCollectionId = typeof SearchConditionCollectionIdSchema.infer

export const SearchConditionCompleteSchema = type({
  complete: SearchOperatorBooleanSchema,
}).configure({ ref: 'SearchConditionComplete' })

export type SearchConditionComplete = typeof SearchConditionCompleteSchema.infer

export const SearchConditionTitleSortSchema = type({
  titleSort: SearchOperatorStringSchema,
}).configure({ ref: 'SearchConditionTitleSort' })

export type SearchConditionTitleSort = typeof SearchConditionTitleSortSchema.infer

export const SearchConditionSharingLabelSchema = type({
  sharingLabel: SearchOperatorEqualityNullableStringSchema,
}).configure({ ref: 'SearchConditionSharingLabel' })

export type SearchConditionSharingLabel = typeof SearchConditionSharingLabelSchema.infer

export const SearchConditionPublisherSchema = type({
  publisher: SearchOperatorEqualityStringSchema,
}).configure({ ref: 'SearchConditionPublisher' })

export type SearchConditionPublisher = typeof SearchConditionPublisherSchema.infer

export const SearchConditionLanguageSchema = type({
  language: SearchOperatorEqualityStringSchema,
}).configure({ ref: 'SearchConditionLanguage' })

export type SearchConditionLanguage = typeof SearchConditionLanguageSchema.infer

export const SearchConditionGenreSchema = type({
  genre: SearchOperatorEqualityNullableStringSchema,
}).configure({ ref: 'SearchConditionGenre' })

export type SearchConditionGenre = typeof SearchConditionGenreSchema.infer

export const SearchConditionSeriesStatusSchema = type({
  seriesStatus: SearchOperatorEqualityStatusSchema,
}).configure({ ref: 'SearchConditionSeriesStatus' })

export type SearchConditionSeriesStatus = typeof SearchConditionSeriesStatusSchema.infer

export const SearchConditionAllOfSeriesSchema = scope({
  SearchConditionLibraryIdSchema: SearchConditionLibraryIdSchema,
  SearchConditionCollectionIdSchema: SearchConditionCollectionIdSchema,
  SearchConditionDeletedSchema: SearchConditionDeletedSchema,
  SearchConditionCompleteSchema: SearchConditionCompleteSchema,
  SearchConditionOneShotSchema: SearchConditionOneShotSchema,
  SearchConditionTitleSchema: SearchConditionTitleSchema,
  SearchConditionTitleSortSchema: SearchConditionTitleSortSchema,
  SearchConditionReleaseDateSchema: SearchConditionReleaseDateSchema,
  SearchConditionTagSchema: SearchConditionTagSchema,
  SearchConditionSharingLabelSchema: SearchConditionSharingLabelSchema,
  SearchConditionPublisherSchema: SearchConditionPublisherSchema,
  SearchConditionLanguageSchema: SearchConditionLanguageSchema,
  SearchConditionGenreSchema: SearchConditionGenreSchema,
  SearchConditionAgeRatingSchema: SearchConditionAgeRatingSchema,
  SearchConditionReadStatusSchema: SearchConditionReadStatusSchema,
  SearchConditionSeriesStatusSchema: SearchConditionSeriesStatusSchema,
  SearchConditionAuthorSchema: SearchConditionAuthorSchema,
  SearchConditionNotableEntitySchema: SearchConditionNotableEntitySchema,
  SearchConditionAnyOfSeriesSchema: { anyOf: 'SearchConditionSeriesSchema[]' },
  SearchConditionSeriesSchema: [
    'SearchConditionAnyOfSeriesSchema | SearchConditionAllOfSeriesSchema | SearchConditionLibraryIdSchema | SearchConditionCollectionIdSchema | SearchConditionDeletedSchema | SearchConditionCompleteSchema | SearchConditionOneShotSchema | SearchConditionTitleSchema | SearchConditionTitleSortSchema | SearchConditionReleaseDateSchema | SearchConditionTagSchema | SearchConditionSharingLabelSchema',
    '|',
    'SearchConditionPublisherSchema | SearchConditionLanguageSchema | SearchConditionGenreSchema | SearchConditionAgeRatingSchema | SearchConditionReadStatusSchema | SearchConditionSeriesStatusSchema | SearchConditionAuthorSchema | SearchConditionNotableEntitySchema',
  ],
  SearchConditionAllOfSeriesSchema: { allOf: 'SearchConditionSeriesSchema[]' },
})
  .export()
  .SearchConditionAllOfSeriesSchema.configure({ ref: 'SearchConditionAllOfSeries' })

export type SearchConditionAllOfSeries = typeof SearchConditionAllOfSeriesSchema.infer

export const SearchConditionSeriesSchema = scope({
  SearchConditionLibraryIdSchema: SearchConditionLibraryIdSchema,
  SearchConditionCollectionIdSchema: SearchConditionCollectionIdSchema,
  SearchConditionDeletedSchema: SearchConditionDeletedSchema,
  SearchConditionCompleteSchema: SearchConditionCompleteSchema,
  SearchConditionOneShotSchema: SearchConditionOneShotSchema,
  SearchConditionTitleSchema: SearchConditionTitleSchema,
  SearchConditionTitleSortSchema: SearchConditionTitleSortSchema,
  SearchConditionReleaseDateSchema: SearchConditionReleaseDateSchema,
  SearchConditionTagSchema: SearchConditionTagSchema,
  SearchConditionSharingLabelSchema: SearchConditionSharingLabelSchema,
  SearchConditionPublisherSchema: SearchConditionPublisherSchema,
  SearchConditionLanguageSchema: SearchConditionLanguageSchema,
  SearchConditionGenreSchema: SearchConditionGenreSchema,
  SearchConditionAgeRatingSchema: SearchConditionAgeRatingSchema,
  SearchConditionReadStatusSchema: SearchConditionReadStatusSchema,
  SearchConditionSeriesStatusSchema: SearchConditionSeriesStatusSchema,
  SearchConditionAuthorSchema: SearchConditionAuthorSchema,
  SearchConditionNotableEntitySchema: SearchConditionNotableEntitySchema,
  SearchConditionAnyOfSeriesSchema: { anyOf: 'SearchConditionSeriesSchema[]' },
  SearchConditionSeriesSchema: [
    'SearchConditionAnyOfSeriesSchema | SearchConditionAllOfSeriesSchema | SearchConditionLibraryIdSchema | SearchConditionCollectionIdSchema | SearchConditionDeletedSchema | SearchConditionCompleteSchema | SearchConditionOneShotSchema | SearchConditionTitleSchema | SearchConditionTitleSortSchema | SearchConditionReleaseDateSchema | SearchConditionTagSchema | SearchConditionSharingLabelSchema',
    '|',
    'SearchConditionPublisherSchema | SearchConditionLanguageSchema | SearchConditionGenreSchema | SearchConditionAgeRatingSchema | SearchConditionReadStatusSchema | SearchConditionSeriesStatusSchema | SearchConditionAuthorSchema | SearchConditionNotableEntitySchema',
  ],
  SearchConditionAllOfSeriesSchema: { allOf: 'SearchConditionSeriesSchema[]' },
})
  .export()
  .SearchConditionSeriesSchema.configure({ ref: 'SearchConditionSeries' })

export type SearchConditionSeries = typeof SearchConditionSeriesSchema.infer

export const SearchConditionAnyOfSeriesSchema = scope({
  SearchConditionLibraryIdSchema: SearchConditionLibraryIdSchema,
  SearchConditionCollectionIdSchema: SearchConditionCollectionIdSchema,
  SearchConditionDeletedSchema: SearchConditionDeletedSchema,
  SearchConditionCompleteSchema: SearchConditionCompleteSchema,
  SearchConditionOneShotSchema: SearchConditionOneShotSchema,
  SearchConditionTitleSchema: SearchConditionTitleSchema,
  SearchConditionTitleSortSchema: SearchConditionTitleSortSchema,
  SearchConditionReleaseDateSchema: SearchConditionReleaseDateSchema,
  SearchConditionTagSchema: SearchConditionTagSchema,
  SearchConditionSharingLabelSchema: SearchConditionSharingLabelSchema,
  SearchConditionPublisherSchema: SearchConditionPublisherSchema,
  SearchConditionLanguageSchema: SearchConditionLanguageSchema,
  SearchConditionGenreSchema: SearchConditionGenreSchema,
  SearchConditionAgeRatingSchema: SearchConditionAgeRatingSchema,
  SearchConditionReadStatusSchema: SearchConditionReadStatusSchema,
  SearchConditionSeriesStatusSchema: SearchConditionSeriesStatusSchema,
  SearchConditionAuthorSchema: SearchConditionAuthorSchema,
  SearchConditionNotableEntitySchema: SearchConditionNotableEntitySchema,
  SearchConditionAnyOfSeriesSchema: { anyOf: 'SearchConditionSeriesSchema[]' },
  SearchConditionSeriesSchema: [
    'SearchConditionAnyOfSeriesSchema | SearchConditionAllOfSeriesSchema | SearchConditionLibraryIdSchema | SearchConditionCollectionIdSchema | SearchConditionDeletedSchema | SearchConditionCompleteSchema | SearchConditionOneShotSchema | SearchConditionTitleSchema | SearchConditionTitleSortSchema | SearchConditionReleaseDateSchema | SearchConditionTagSchema | SearchConditionSharingLabelSchema',
    '|',
    'SearchConditionPublisherSchema | SearchConditionLanguageSchema | SearchConditionGenreSchema | SearchConditionAgeRatingSchema | SearchConditionReadStatusSchema | SearchConditionSeriesStatusSchema | SearchConditionAuthorSchema | SearchConditionNotableEntitySchema',
  ],
  SearchConditionAllOfSeriesSchema: { allOf: 'SearchConditionSeriesSchema[]' },
})
  .export()
  .SearchConditionAnyOfSeriesSchema.configure({ ref: 'SearchConditionAnyOfSeries' })

export type SearchConditionAnyOfSeries = typeof SearchConditionAnyOfSeriesSchema.infer

export const SeriesMetadataUpdateDtoSchema = type({
  'ageRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ageRatingLock?': 'boolean',
  'alternateTitles?': type(AlternateTitleUpdateDtoSchema).array(),
  'alternateTitlesLock?': 'boolean',
  'genres?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'genresLock?': 'boolean',
  'language?': 'string',
  'languageLock?': 'boolean',
  'links?': type(WebLinkUpdateDtoSchema).array(),
  'linksLock?': 'boolean',
  'publisher?': 'string',
  'publisherLock?': 'boolean',
  'readingDirection?': "'LEFT_TO_RIGHT' | 'RIGHT_TO_LEFT' | 'VERTICAL' | 'WEBTOON'",
  'readingDirectionLock?': 'boolean',
  'sharingLabels?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'sharingLabelsLock?': 'boolean',
  'status?': "'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'",
  'statusLock?': 'boolean',
  'summary?': 'string',
  'summaryLock?': 'boolean',
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tagsLock?': 'boolean',
  'title?': 'string',
  'titleLock?': 'boolean',
  'titleSort?': 'string',
  'titleSortLock?': 'boolean',
  'totalBookCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalBookCountLock?': 'boolean',
})
  .describe(
    "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
  )
  .configure({ ref: 'SeriesMetadataUpdateDto' })

export type SeriesMetadataUpdateDto = typeof SeriesMetadataUpdateDtoSchema.infer

export const SeriesSearchSchema = type({
  'condition?': SearchConditionSeriesSchema,
  'fullTextSearch?': 'string',
}).configure({ ref: 'SeriesSearch' })

export type SeriesSearch = typeof SeriesSearchSchema.infer

export const SettingMultiSourceIntegerSchema = type({
  'configurationSource?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'databaseSource?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'effectiveValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'SettingMultiSourceInteger' })

export type SettingMultiSourceInteger = typeof SettingMultiSourceIntegerSchema.infer

export const SettingMultiSourceStringSchema = type({
  'configurationSource?': 'string',
  'databaseSource?': 'string',
  'effectiveValue?': 'string',
}).configure({ ref: 'SettingMultiSourceString' })

export type SettingMultiSourceString = typeof SettingMultiSourceStringSchema.infer

export const SettingsDtoSchema = type({
  'deleteEmptyCollections?': 'boolean',
  'deleteEmptyReadLists?': 'boolean',
  'kepubifyPath?': SettingMultiSourceStringSchema,
  'koboPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'koboProxy?': 'boolean',
  'maxUploadFileSizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nextUiAsDefault?': 'boolean',
  'rememberMeDurationDays?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'serverContextPath?': SettingMultiSourceStringSchema,
  'serverPort?': SettingMultiSourceIntegerSchema,
  'taskPoolSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'thumbnailSize?': "'DEFAULT' | 'MEDIUM' | 'LARGE' | 'XLARGE'",
}).configure({ ref: 'SettingsDto' })

export type SettingsDto = typeof SettingsDtoSchema.infer

export const SettingsUpdateDtoSchema = type({
  'deleteEmptyCollections?': 'boolean',
  'deleteEmptyReadLists?': 'boolean',
  'kepubifyPath?': type('string').describe('Will be removed in a future version'),
  'koboPort?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 65535',
  'koboProxy?': 'boolean',
  'nextUiAsDefault?': 'boolean',
  'rememberMeDurationDays?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'renewRememberMeKey?': 'boolean',
  'serverContextPath?': type('string').and(/^\/[\w-\/]*[a-zA-Z0-9]$/),
  'serverPort?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 65535',
  'taskPoolSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'thumbnailSize?': "'DEFAULT' | 'MEDIUM' | 'LARGE' | 'XLARGE'",
})
  .describe("Fields to update. You can omit fields you don't want to update.")
  .configure({ ref: 'SettingsUpdateDto' })

export type SettingsUpdateDto = typeof SettingsUpdateDtoSchema.infer

export const SharedLibrariesUpdateDtoSchema = type({
  all: 'boolean',
  libraryIds: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).configure({ ref: 'SharedLibrariesUpdateDto' })

export type SharedLibrariesUpdateDto = typeof SharedLibrariesUpdateDtoSchema.infer

export const StreamingResponseBodySchema = type('unknown').configure({
  ref: 'StreamingResponseBody',
})

export type StreamingResponseBody = typeof StreamingResponseBodySchema.infer

export const TachiyomiReadProgressDtoSchema = type({
  booksCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksInProgressCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksReadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksUnreadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lastReadContinuousIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'TachiyomiReadProgressDto' })

export type TachiyomiReadProgressDto = typeof TachiyomiReadProgressDtoSchema.infer

export const TachiyomiReadProgressUpdateDtoSchema = type({
  lastBookRead: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'TachiyomiReadProgressUpdateDto' })

export type TachiyomiReadProgressUpdateDto = typeof TachiyomiReadProgressUpdateDtoSchema.infer

export const TachiyomiReadProgressUpdateV2DtoSchema = type({
  lastBookNumberSortRead: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
}).configure({ ref: 'TachiyomiReadProgressUpdateV2Dto' })

export type TachiyomiReadProgressUpdateV2Dto = typeof TachiyomiReadProgressUpdateV2DtoSchema.infer

export const TachiyomiReadProgressV2DtoSchema = type({
  booksCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksInProgressCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksReadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksUnreadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lastReadContinuousNumberSort: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  maxNumberSort: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'TachiyomiReadProgressV2Dto' })

export type TachiyomiReadProgressV2Dto = typeof TachiyomiReadProgressV2DtoSchema.infer

export const ThumbnailBookDtoSchema = type({
  bookId: 'string',
  fileSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  id: 'string',
  mediaType: 'string',
  selected: 'boolean',
  type: 'string',
  width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ThumbnailBookDto' })

export type ThumbnailBookDto = typeof ThumbnailBookDtoSchema.infer

export const ThumbnailReadListDtoSchema = type({
  fileSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  id: 'string',
  mediaType: 'string',
  readListId: 'string',
  selected: 'boolean',
  type: 'string',
  width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ThumbnailReadListDto' })

export type ThumbnailReadListDto = typeof ThumbnailReadListDtoSchema.infer

export const ThumbnailSeriesCollectionDtoSchema = type({
  collectionId: 'string',
  fileSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  id: 'string',
  mediaType: 'string',
  selected: 'boolean',
  type: 'string',
  width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ThumbnailSeriesCollectionDto' })

export type ThumbnailSeriesCollectionDto = typeof ThumbnailSeriesCollectionDtoSchema.infer

export const ThumbnailSeriesDtoSchema = type({
  fileSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  id: 'string',
  mediaType: 'string',
  selected: 'boolean',
  seriesId: 'string',
  type: 'string',
  width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ThumbnailSeriesDto' })

export type ThumbnailSeriesDto = typeof ThumbnailSeriesDtoSchema.infer

export const TransientBookDtoSchema = type({
  comment: 'string',
  fileLastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  files: 'string[]',
  id: 'string',
  mediaType: 'string',
  name: 'string',
  'number?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  pages: type(PageDtoSchema).array(),
  'seriesId?': 'string',
  size: 'string',
  sizeBytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: 'string',
  url: 'string',
}).configure({ ref: 'TransientBookDto' })

export type TransientBookDto = typeof TransientBookDtoSchema.infer

export const UserCreationDtoSchema = type({
  'ageRestriction?': AgeRestrictionUpdateDtoSchema,
  email: 'string',
  'labelsAllow?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'labelsExclude?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  roles: 'string[]',
  'sharedLibraries?': SharedLibrariesUpdateDtoSchema,
}).configure({ ref: 'UserCreationDto' })

export type UserCreationDto = typeof UserCreationDtoSchema.infer

export const UserDtoSchema = type({
  'ageRestriction?': AgeRestrictionDtoSchema,
  email: 'string',
  id: 'string',
  labelsAllow: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  labelsExclude: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  roles: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  sharedAllLibraries: 'boolean',
  sharedLibrariesIds: type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
}).configure({ ref: 'UserDto' })

export type UserDto = typeof UserDtoSchema.infer

export const UserUpdateDtoSchema = type({
  'ageRestriction?': AgeRestrictionUpdateDtoSchema,
  'labelsAllow?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'labelsExclude?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'sharedLibraries?': SharedLibrariesUpdateDtoSchema,
}).configure({ ref: 'UserUpdateDto' })

export type UserUpdateDto = typeof UserUpdateDtoSchema.infer

export const ViolationSchema = type({ 'fieldName?': 'string', 'message?': 'string' }).configure({
  ref: 'Violation',
})

export type Violation = typeof ViolationSchema.infer

export const ValidationErrorResponseSchema = type({
  violations: type(ViolationSchema).array(),
}).configure({ ref: 'ValidationErrorResponse' })

export type ValidationErrorResponse = typeof ValidationErrorResponseSchema.infer

export const WPLinkDtoSchema = type({
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'href?': 'string',
  properties: type({ '[string]': type({ '[string]': 'unknown' }) }),
  'rel?': 'string',
  'templated?': 'boolean',
  'title?': 'string',
  'type?': 'string',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'WPLinkDto' })

export type WPLinkDto = typeof WPLinkDtoSchema.infer

export const WPContributorDtoSchema = type({
  links: type(WPLinkDtoSchema).array(),
  name: 'string',
  'position?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'WPContributorDto' })

export type WPContributorDto = typeof WPContributorDtoSchema.infer

export const WPBelongsToDtoSchema = type({
  collection: type(WPContributorDtoSchema).array(),
  series: type(WPContributorDtoSchema).array(),
}).configure({ ref: 'WPBelongsToDto' })

export type WPBelongsToDto = typeof WPBelongsToDtoSchema.infer

export const WPMetadataDtoSchema = type({
  artist: 'string[]',
  author: 'string[]',
  'belongsTo?': WPBelongsToDtoSchema,
  colorist: 'string[]',
  'conformsTo?': 'string',
  contributor: 'string[]',
  'description?': 'string',
  editor: 'string[]',
  'identifier?': 'string',
  illustrator: 'string[]',
  inker: 'string[]',
  'language?': 'string',
  letterer: 'string[]',
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'numberOfPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  penciler: 'string[]',
  'published?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  publisher: 'string[]',
  'readingProgression?': "'rtl' | 'ltr' | 'ttb' | 'btt' | 'auto'",
  rendition: type({ '[string]': 'unknown' }),
  'sortAs?': 'string',
  subject: 'string[]',
  'subtitle?': 'string',
  title: 'string',
  translator: 'string[]',
  'type?': 'string',
}).configure({ ref: 'WPMetadataDto' })

export type WPMetadataDto = typeof WPMetadataDtoSchema.infer

export const WPPublicationDtoSchema = type({
  'context?': 'string',
  images: type(WPLinkDtoSchema).array(),
  landmarks: type(WPLinkDtoSchema).array(),
  links: type(WPLinkDtoSchema).array(),
  metadata: WPMetadataDtoSchema,
  pageList: type(WPLinkDtoSchema).array(),
  readingOrder: type(WPLinkDtoSchema).array(),
  resources: type(WPLinkDtoSchema).array(),
  toc: type(WPLinkDtoSchema).array(),
}).configure({ ref: 'WPPublicationDto' })

export type WPPublicationDto = typeof WPPublicationDtoSchema.infer

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
