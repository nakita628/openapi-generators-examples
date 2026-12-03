import { type, scope } from 'arktype'

export const AgeRestrictionDtoSchema = type({
  age: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  restriction: "'ALLOW_ONLY' | 'EXCLUDE'",
})

export type AgeRestrictionDtoSchema = typeof AgeRestrictionDtoSchema.infer

export const AgeRestrictionUpdateDtoSchema = type({
  age: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  restriction: "'ALLOW_ONLY' | 'EXCLUDE' | 'NONE'",
})

export type AgeRestrictionUpdateDtoSchema = typeof AgeRestrictionUpdateDtoSchema.infer

export const AlternateTitleDtoSchema = type({ label: 'string', title: 'string' })

export type AlternateTitleDtoSchema = typeof AlternateTitleDtoSchema.infer

export const AlternateTitleUpdateDtoSchema = type({
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  title: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type AlternateTitleUpdateDtoSchema = typeof AlternateTitleUpdateDtoSchema.infer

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
})

export type ApiKeyDtoSchema = typeof ApiKeyDtoSchema.infer

export const ApiKeyRequestDtoSchema = type({
  comment: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ApiKeyRequestDtoSchema = typeof ApiKeyRequestDtoSchema.infer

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
})

export type AuthenticationActivityDtoSchema = typeof AuthenticationActivityDtoSchema.infer

export const AuthorDtoSchema = type({ name: 'string', role: 'string' })

export type AuthorDtoSchema = typeof AuthorDtoSchema.infer

export const AuthorUpdateDtoSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  role: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type AuthorUpdateDtoSchema = typeof AuthorUpdateDtoSchema.infer

export const MediaDtoSchema = type({
  comment: 'string',
  epubDivinaCompatible: 'boolean',
  epubIsKepub: 'boolean',
  mediaProfile: 'string',
  mediaType: 'string',
  pagesCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  status: 'string',
})

export type MediaDtoSchema = typeof MediaDtoSchema.infer

export const WebLinkDtoSchema = type({ label: 'string', url: 'string' })

export type WebLinkDtoSchema = typeof WebLinkDtoSchema.infer

export const NotableEntityDtoSchema = type({ kind: 'string', name: 'string' })

export type NotableEntityDtoSchema = typeof NotableEntityDtoSchema.infer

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
})

export type BookMetadataDtoSchema = typeof BookMetadataDtoSchema.infer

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
})

export type ReadProgressDtoSchema = typeof ReadProgressDtoSchema.infer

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
})

export type BookDtoSchema = typeof BookDtoSchema.infer

export const BookImportDtoSchema = type({
  'destinationName?': 'string',
  seriesId: 'string',
  sourceFile: 'string',
  'upgradeBookId?': 'string',
})

export type BookImportDtoSchema = typeof BookImportDtoSchema.infer

export const BookImportBatchDtoSchema = type({
  books: type(BookImportDtoSchema).array(),
  copyMode: "'MOVE' | 'COPY' | 'HARDLINK'",
})

export type BookImportBatchDtoSchema = typeof BookImportBatchDtoSchema.infer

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
})

export type BookMetadataAggregationDtoSchema = typeof BookMetadataAggregationDtoSchema.infer

export const WebLinkUpdateDtoSchema = type({
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'url?': 'string',
})

export type WebLinkUpdateDtoSchema = typeof WebLinkUpdateDtoSchema.infer

export const NotableEntityUpdateDtoSchema = type({
  kind: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type NotableEntityUpdateDtoSchema = typeof NotableEntityUpdateDtoSchema.infer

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
}).describe(
  "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
)

export type BookMetadataUpdateDtoSchema = typeof BookMetadataUpdateDtoSchema.infer

export const SearchOperatorIsSchema = type({ value: 'unknown' })

export type SearchOperatorIsSchema = typeof SearchOperatorIsSchema.infer

export const SearchOperatorIsNotSchema = type({ value: 'unknown' })

export type SearchOperatorIsNotSchema = typeof SearchOperatorIsNotSchema.infer

export const SearchOperatorEqualityStringSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityStringSchema = typeof SearchOperatorEqualityStringSchema.infer

export const SearchConditionLibraryIdSchema = type({
  libraryId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionLibraryIdSchema = typeof SearchConditionLibraryIdSchema.infer

export const SearchConditionReadListIdSchema = type({
  readListId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionReadListIdSchema = typeof SearchConditionReadListIdSchema.infer

export const SearchConditionSeriesIdSchema = type({ seriesId: SearchOperatorEqualityStringSchema })

export type SearchConditionSeriesIdSchema = typeof SearchConditionSeriesIdSchema.infer

export const SearchOperatorBooleanSchema = scope({
  SearchOperatorBooleanSchemaBase: { operator: 'string' },
  SearchOperatorIsFalseSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorIsTrueSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorBooleanSchema: [
    ['SearchOperatorIsTrueSchema', '&', { operator: "'isTrue'" }],
    '|',
    ['SearchOperatorIsFalseSchema', '&', { operator: "'isFalse'" }],
  ],
}).export().SearchOperatorBooleanSchema

export type SearchOperatorBooleanSchema = typeof SearchOperatorBooleanSchema.infer

export const SearchOperatorIsTrueSchema = scope({
  SearchOperatorBooleanSchemaBase: { operator: 'string' },
  SearchOperatorIsFalseSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorIsTrueSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorBooleanSchema: [
    ['SearchOperatorIsTrueSchema', '&', { operator: "'isTrue'" }],
    '|',
    ['SearchOperatorIsFalseSchema', '&', { operator: "'isFalse'" }],
  ],
}).export().SearchOperatorIsTrueSchema

export type SearchOperatorIsTrueSchema = typeof SearchOperatorIsTrueSchema.infer

export const SearchOperatorIsFalseSchema = scope({
  SearchOperatorBooleanSchemaBase: { operator: 'string' },
  SearchOperatorIsFalseSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorIsTrueSchema: 'SearchOperatorBooleanSchemaBase',
  SearchOperatorBooleanSchema: [
    ['SearchOperatorIsTrueSchema', '&', { operator: "'isTrue'" }],
    '|',
    ['SearchOperatorIsFalseSchema', '&', { operator: "'isFalse'" }],
  ],
}).export().SearchOperatorIsFalseSchema

export type SearchOperatorIsFalseSchema = typeof SearchOperatorIsFalseSchema.infer

export const SearchConditionDeletedSchema = type({ deleted: SearchOperatorBooleanSchema })

export type SearchConditionDeletedSchema = typeof SearchConditionDeletedSchema.infer

export const SearchConditionOneShotSchema = type({ oneShot: SearchOperatorBooleanSchema })

export type SearchConditionOneShotSchema = typeof SearchConditionOneShotSchema.infer

export const SearchOperatorBeginsWithSchema = type({ value: 'string' })

export type SearchOperatorBeginsWithSchema = typeof SearchOperatorBeginsWithSchema.infer

export const SearchOperatorDoesNotBeginWithSchema = type({ value: 'string' })

export type SearchOperatorDoesNotBeginWithSchema = typeof SearchOperatorDoesNotBeginWithSchema.infer

export const SearchOperatorContainsSchema = type({ value: 'string' })

export type SearchOperatorContainsSchema = typeof SearchOperatorContainsSchema.infer

export const SearchOperatorDoesNotContainSchema = type({ value: 'string' })

export type SearchOperatorDoesNotContainSchema = typeof SearchOperatorDoesNotContainSchema.infer

export const SearchOperatorEndsWithSchema = type({ value: 'string' })

export type SearchOperatorEndsWithSchema = typeof SearchOperatorEndsWithSchema.infer

export const SearchOperatorDoesNotEndWithSchema = type({ value: 'string' })

export type SearchOperatorDoesNotEndWithSchema = typeof SearchOperatorDoesNotEndWithSchema.infer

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
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorStringSchema = typeof SearchOperatorStringSchema.infer

export const SearchConditionTitleSchema = type({ title: SearchOperatorStringSchema })

export type SearchConditionTitleSchema = typeof SearchConditionTitleSchema.infer

export const SearchOperatorBeforeSchema = type({
  dateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SearchOperatorBeforeSchema = typeof SearchOperatorBeforeSchema.infer

export const SearchOperatorAfterSchema = type({
  dateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SearchOperatorAfterSchema = typeof SearchOperatorAfterSchema.infer

export const SearchOperatorIsInTheLastSchema = type({ duration: 'string' })

export type SearchOperatorIsInTheLastSchema = typeof SearchOperatorIsInTheLastSchema.infer

export const SearchOperatorIsNotInTheLastSchema = type({ duration: 'string' })

export type SearchOperatorIsNotInTheLastSchema = typeof SearchOperatorIsNotInTheLastSchema.infer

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
}).export().SearchOperatorDateSchema

export type SearchOperatorDateSchema = typeof SearchOperatorDateSchema.infer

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
}).export().SearchOperatorIsNullSchema

export type SearchOperatorIsNullSchema = typeof SearchOperatorIsNullSchema.infer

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
}).export().SearchOperatorIsNotNullSchema

export type SearchOperatorIsNotNullSchema = typeof SearchOperatorIsNotNullSchema.infer

export const SearchConditionReleaseDateSchema = type({ releaseDate: SearchOperatorDateSchema })

export type SearchConditionReleaseDateSchema = typeof SearchConditionReleaseDateSchema.infer

export const SearchOperatorGreaterThanSchema = type({ value: 'unknown' })

export type SearchOperatorGreaterThanSchema = typeof SearchOperatorGreaterThanSchema.infer

export const SearchOperatorLessThanSchema = type({ value: 'unknown' })

export type SearchOperatorLessThanSchema = typeof SearchOperatorLessThanSchema.infer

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
}).export().SearchOperatorEqualityNullableStringSchema

export type SearchOperatorEqualityNullableStringSchema =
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
}).export().SearchOperatorIsNullTSchema

export type SearchOperatorIsNullTSchema = typeof SearchOperatorIsNullTSchema.infer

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
}).export().SearchOperatorNumericNullableIntegerSchema

export type SearchOperatorNumericNullableIntegerSchema =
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
}).export().SearchOperatorIsNotNullTSchema

export type SearchOperatorIsNotNullTSchema = typeof SearchOperatorIsNotNullTSchema.infer

export const SearchConditionTagSchema = type({ tag: SearchOperatorEqualityNullableStringSchema })

export type SearchConditionTagSchema = typeof SearchConditionTagSchema.infer

export const SearchOperatorNumericTFloatSchema = type(
  type(
    type(type(SearchOperatorGreaterThanSchema).and({ operator: "'greaterThan'" })).or(
      type(SearchOperatorLessThanSchema).and({ operator: "'lessThan'" }),
    ),
  ).or(type(SearchOperatorIsSchema).and({ operator: "'is'" })),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorNumericTFloatSchema = typeof SearchOperatorNumericTFloatSchema.infer

export const SearchConditionNumberSortSchema = type({
  numberSort: SearchOperatorNumericTFloatSchema,
})

export type SearchConditionNumberSortSchema = typeof SearchConditionNumberSortSchema.infer

export const SearchOperatorEqualityReadStatusSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityReadStatusSchema =
  typeof SearchOperatorEqualityReadStatusSchema.infer

export const SearchConditionReadStatusSchema = type({
  readStatus: SearchOperatorEqualityReadStatusSchema,
})

export type SearchConditionReadStatusSchema = typeof SearchConditionReadStatusSchema.infer

export const SearchOperatorEqualityStatusSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityStatusSchema = typeof SearchOperatorEqualityStatusSchema.infer

export const SearchConditionMediaStatusSchema = type({
  mediaStatus: SearchOperatorEqualityStatusSchema,
})

export type SearchConditionMediaStatusSchema = typeof SearchConditionMediaStatusSchema.infer

export const SearchOperatorEqualityMediaProfileSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityMediaProfileSchema =
  typeof SearchOperatorEqualityMediaProfileSchema.infer

export const SearchConditionMediaProfileSchema = type({
  mediaProfile: SearchOperatorEqualityMediaProfileSchema,
})

export type SearchConditionMediaProfileSchema = typeof SearchConditionMediaProfileSchema.infer

export const SearchOperatorEqualityAuthorMatchSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityAuthorMatchSchema =
  typeof SearchOperatorEqualityAuthorMatchSchema.infer

export const SearchConditionAuthorSchema = type({ author: SearchOperatorEqualityAuthorMatchSchema })

export type SearchConditionAuthorSchema = typeof SearchConditionAuthorSchema.infer

export const SearchOperatorEqualityNotableEntityMatchSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityNotableEntityMatchSchema =
  typeof SearchOperatorEqualityNotableEntityMatchSchema.infer

export const SearchConditionNotableEntitySchema = type({
  notableEntity: SearchOperatorEqualityNotableEntityMatchSchema,
})

export type SearchConditionNotableEntitySchema = typeof SearchConditionNotableEntitySchema.infer

export const SearchOperatorEqualityPosterMatchSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityPosterMatchSchema =
  typeof SearchOperatorEqualityPosterMatchSchema.infer

export const SearchConditionPosterSchema = type({ poster: SearchOperatorEqualityPosterMatchSchema })

export type SearchConditionPosterSchema = typeof SearchConditionPosterSchema.infer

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
}).export().SearchConditionBookSchema

export type SearchConditionBookSchema = typeof SearchConditionBookSchema.infer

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
}).export().SearchConditionAnyOfBookSchema

export type SearchConditionAnyOfBookSchema = typeof SearchConditionAnyOfBookSchema.infer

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
}).export().SearchConditionAllOfBookSchema

export type SearchConditionAllOfBookSchema = typeof SearchConditionAllOfBookSchema.infer

export const BookSearchSchema = type({
  'condition?': SearchConditionBookSchema,
  'fullTextSearch?': 'string',
})

export type BookSearchSchema = typeof BookSearchSchema.infer

export const ClaimStatusSchema = type({ isClaimed: 'boolean' })

export type ClaimStatusSchema = typeof ClaimStatusSchema.infer

export const ClientSettingDtoSchema = type({ 'allowUnauthorized?': 'boolean', value: 'string' })

export type ClientSettingDtoSchema = typeof ClientSettingDtoSchema.infer

export const ClientSettingGlobalUpdateDtoSchema = type({
  allowUnauthorized: 'boolean',
  value: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ClientSettingGlobalUpdateDtoSchema = typeof ClientSettingGlobalUpdateDtoSchema.infer

export const ClientSettingUserUpdateDtoSchema = type({
  value: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ClientSettingUserUpdateDtoSchema = typeof ClientSettingUserUpdateDtoSchema.infer

export const CollectionCreationDtoSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  ordered: 'boolean',
  seriesIds: type('string[]').and(type('unknown[] >= 1')),
})

export type CollectionCreationDtoSchema = typeof CollectionCreationDtoSchema.infer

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
})

export type CollectionDtoSchema = typeof CollectionDtoSchema.infer

export const CollectionUpdateDtoSchema = type({
  'name?': 'string',
  'ordered?': 'boolean',
  'seriesIds?': 'string[]',
})

export type CollectionUpdateDtoSchema = typeof CollectionUpdateDtoSchema.infer

export const PathDtoSchema = type({ name: 'string', path: 'string', type: 'string' })

export type PathDtoSchema = typeof PathDtoSchema.infer

export const DirectoryListingDtoSchema = type({
  directories: type(PathDtoSchema).array(),
  files: type(PathDtoSchema).array(),
  'parent?': 'string',
})

export type DirectoryListingDtoSchema = typeof DirectoryListingDtoSchema.infer

export const DirectoryRequestDtoSchema = type({ path: 'string', showFiles: 'boolean' })

export type DirectoryRequestDtoSchema = typeof DirectoryRequestDtoSchema.infer

export const GroupCountDtoSchema = type({
  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  group: 'string',
})

export type GroupCountDtoSchema = typeof GroupCountDtoSchema.infer

export const HistoricalEventDtoSchema = type({
  'bookId?': 'string',
  id: 'string',
  properties: type({ '[string]': 'string' }),
  'seriesId?': 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: 'string',
})

export type HistoricalEventDtoSchema = typeof HistoricalEventDtoSchema.infer

export const ItemAuthorDtoSchema = type({
  'name?': type('string').describe("Author's name"),
  'url?': type('string').describe('URL of a site owned by the author'),
})

export type ItemAuthorDtoSchema = typeof ItemAuthorDtoSchema.infer

export const KomgaExtensionDtoSchema = type({
  read: type('boolean').describe(
    'Whether the current item has been marked read by the current user',
  ),
})

export type KomgaExtensionDtoSchema = typeof KomgaExtensionDtoSchema.infer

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
})

export type ItemDtoSchema = typeof ItemDtoSchema.infer

export const JsonFeedDtoSchema = type({
  'description?': type('string').describe('Provides more detail on what the feed is about'),
  'home_page_url?': type('string').describe('URL of the resource that the feed describes'),
  items: type(ItemDtoSchema).array(),
  title: type('string').describe('Name of the feed'),
  version: type('string').describe('URL of the version of the format the feed uses'),
})

export type JsonFeedDtoSchema = typeof JsonFeedDtoSchema.infer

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
})

export type LibraryCreationDtoSchema = typeof LibraryCreationDtoSchema.infer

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
})

export type LibraryDtoSchema = typeof LibraryDtoSchema.infer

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
}).describe("Fields to update. You can omit fields you don't want to update.")

export type LibraryUpdateDtoSchema = typeof LibraryUpdateDtoSchema.infer

export const LocationSchema = type({
  fragments: 'string[]',
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'progression?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'totalProgression?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type LocationSchema = typeof LocationSchema.infer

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
})

export type MediaTypeSchema = typeof MediaTypeSchema.infer

export const OAuth2ClientDtoSchema = type({ name: 'string', registrationId: 'string' })

export type OAuth2ClientDtoSchema = typeof OAuth2ClientDtoSchema.infer

export const SortObjectSchema = type({
  'empty?': 'boolean',
  'sorted?': 'boolean',
  'unsorted?': 'boolean',
})

export type SortObjectSchema = typeof SortObjectSchema.infer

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
})

export type PageableObjectSchema = typeof PageableObjectSchema.infer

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
})

export type PageAuthenticationActivityDtoSchema = typeof PageAuthenticationActivityDtoSchema.infer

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
})

export type PageAuthorDtoSchema = typeof PageAuthorDtoSchema.infer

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
})

export type PageBookDtoSchema = typeof PageBookDtoSchema.infer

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
})

export type PageCollectionDtoSchema = typeof PageCollectionDtoSchema.infer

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
})

export type PageDtoSchema = typeof PageDtoSchema.infer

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
})

export type PageHashCreationDtoSchema = typeof PageHashCreationDtoSchema.infer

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
})

export type PageHashKnownDtoSchema = typeof PageHashKnownDtoSchema.infer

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
})

export type PageHashMatchDtoSchema = typeof PageHashMatchDtoSchema.infer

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
})

export type PageHashUnknownDtoSchema = typeof PageHashUnknownDtoSchema.infer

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
})

export type PageHistoricalEventDtoSchema = typeof PageHistoricalEventDtoSchema.infer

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
})

export type PageIntegerSchema = typeof PageIntegerSchema.infer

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
})

export type PagePageHashKnownDtoSchema = typeof PagePageHashKnownDtoSchema.infer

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
})

export type PagePageHashMatchDtoSchema = typeof PagePageHashMatchDtoSchema.infer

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
})

export type PagePageHashUnknownDtoSchema = typeof PagePageHashUnknownDtoSchema.infer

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
})

export type ReadListDtoSchema = typeof ReadListDtoSchema.infer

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
})

export type PageReadListDtoSchema = typeof PageReadListDtoSchema.infer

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
}).describe('Paginated API response container')

export type PageResponseNotableEntityDtoSchema = typeof PageResponseNotableEntityDtoSchema.infer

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
}).describe('Paginated API response container')

export type PageResponseStringSchema = typeof PageResponseStringSchema.infer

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
})

export type SeriesMetadataDtoSchema = typeof SeriesMetadataDtoSchema.infer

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
})

export type SeriesDtoSchema = typeof SeriesDtoSchema.infer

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
})

export type PageSeriesDtoSchema = typeof PageSeriesDtoSchema.infer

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
})

export type PageStringSchema = typeof PageStringSchema.infer

export const PasswordUpdateDtoSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type PasswordUpdateDtoSchema = typeof PasswordUpdateDtoSchema.infer

export const R2DeviceSchema = type({ id: 'string', name: 'string' })

export type R2DeviceSchema = typeof R2DeviceSchema.infer

export const TextSchema = type({ 'after?': 'string', 'before?': 'string', 'highlight?': 'string' })

export type TextSchema = typeof TextSchema.infer

export const R2LocatorSchema = type({
  href: 'string',
  'koboSpan?': 'string',
  'locations?': LocationSchema,
  'text?': TextSchema,
  'title?': 'string',
  type: 'string',
})

export type R2LocatorSchema = typeof R2LocatorSchema.infer

export const R2PositionsSchema = type({
  positions: type(R2LocatorSchema).array(),
  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type R2PositionsSchema = typeof R2PositionsSchema.infer

export const R2ProgressionSchema = type({
  device: R2DeviceSchema,
  locator: R2LocatorSchema,
  modified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type R2ProgressionSchema = typeof R2ProgressionSchema.infer

export const ReadListCreationDtoSchema = type({
  bookIds: type('string[]').and(type('unknown[] >= 1')),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  ordered: 'boolean',
  summary: 'string',
})

export type ReadListCreationDtoSchema = typeof ReadListCreationDtoSchema.infer

export const ReadListMatchDtoSchema = type({ errorCode: 'string', name: 'string' })

export type ReadListMatchDtoSchema = typeof ReadListMatchDtoSchema.infer

export const ReadListRequestBookDtoSchema = type({
  number: 'string',
  series: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ReadListRequestBookDtoSchema = typeof ReadListRequestBookDtoSchema.infer

export const ReadListRequestBookMatchBookDtoSchema = type({
  bookId: 'string',
  number: 'string',
  title: 'string',
})

export type ReadListRequestBookMatchBookDtoSchema =
  typeof ReadListRequestBookMatchBookDtoSchema.infer

export const ReadListRequestBookMatchSeriesDtoSchema = type({
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  seriesId: 'string',
  title: 'string',
})

export type ReadListRequestBookMatchSeriesDtoSchema =
  typeof ReadListRequestBookMatchSeriesDtoSchema.infer

export const ReadListRequestBookMatchDtoSchema = type({
  books: type(ReadListRequestBookMatchBookDtoSchema).array(),
  series: ReadListRequestBookMatchSeriesDtoSchema,
})

export type ReadListRequestBookMatchDtoSchema = typeof ReadListRequestBookMatchDtoSchema.infer

export const ReadListRequestBookMatchesDtoSchema = type({
  matches: type(ReadListRequestBookMatchDtoSchema).array(),
  request: ReadListRequestBookDtoSchema,
})

export type ReadListRequestBookMatchesDtoSchema = typeof ReadListRequestBookMatchesDtoSchema.infer

export const ReadListRequestMatchDtoSchema = type({
  errorCode: 'string',
  readListMatch: ReadListMatchDtoSchema,
  requests: type(ReadListRequestBookMatchesDtoSchema).array(),
})

export type ReadListRequestMatchDtoSchema = typeof ReadListRequestMatchDtoSchema.infer

export const ReadListUpdateDtoSchema = type({
  'bookIds?': 'string[]',
  'name?': 'string',
  'ordered?': 'boolean',
  'summary?': 'string',
})

export type ReadListUpdateDtoSchema = typeof ReadListUpdateDtoSchema.infer

export const ReadProgressUpdateDtoSchema = type({
  'completed?': 'boolean',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe(
  'page can be omitted if completed is set to true. completed can be omitted, and will be set accordingly depending on the page passed and the total number of pages in the book.',
)

export type ReadProgressUpdateDtoSchema = typeof ReadProgressUpdateDtoSchema.infer

export const ReleaseDtoSchema = type({
  description: 'string',
  latest: 'boolean',
  preRelease: 'boolean',
  releaseDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string',
  version: 'string',
})

export type ReleaseDtoSchema = typeof ReleaseDtoSchema.infer

export const ScanRequestDtoSchema = type({ path: 'string' })

export type ScanRequestDtoSchema = typeof ScanRequestDtoSchema.infer

export const SearchConditionAgeRatingSchema = type({
  ageRating: SearchOperatorNumericNullableIntegerSchema,
})

export type SearchConditionAgeRatingSchema = typeof SearchConditionAgeRatingSchema.infer

export const SearchConditionCollectionIdSchema = type({
  collectionId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionCollectionIdSchema = typeof SearchConditionCollectionIdSchema.infer

export const SearchConditionCompleteSchema = type({ complete: SearchOperatorBooleanSchema })

export type SearchConditionCompleteSchema = typeof SearchConditionCompleteSchema.infer

export const SearchConditionTitleSortSchema = type({ titleSort: SearchOperatorStringSchema })

export type SearchConditionTitleSortSchema = typeof SearchConditionTitleSortSchema.infer

export const SearchConditionSharingLabelSchema = type({
  sharingLabel: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionSharingLabelSchema = typeof SearchConditionSharingLabelSchema.infer

export const SearchConditionPublisherSchema = type({
  publisher: SearchOperatorEqualityStringSchema,
})

export type SearchConditionPublisherSchema = typeof SearchConditionPublisherSchema.infer

export const SearchConditionLanguageSchema = type({ language: SearchOperatorEqualityStringSchema })

export type SearchConditionLanguageSchema = typeof SearchConditionLanguageSchema.infer

export const SearchConditionGenreSchema = type({
  genre: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionGenreSchema = typeof SearchConditionGenreSchema.infer

export const SearchConditionSeriesStatusSchema = type({
  seriesStatus: SearchOperatorEqualityStatusSchema,
})

export type SearchConditionSeriesStatusSchema = typeof SearchConditionSeriesStatusSchema.infer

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
}).export().SearchConditionAllOfSeriesSchema

export type SearchConditionAllOfSeriesSchema = typeof SearchConditionAllOfSeriesSchema.infer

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
}).export().SearchConditionSeriesSchema

export type SearchConditionSeriesSchema = typeof SearchConditionSeriesSchema.infer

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
}).export().SearchConditionAnyOfSeriesSchema

export type SearchConditionAnyOfSeriesSchema = typeof SearchConditionAnyOfSeriesSchema.infer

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
}).describe(
  "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
)

export type SeriesMetadataUpdateDtoSchema = typeof SeriesMetadataUpdateDtoSchema.infer

export const SeriesSearchSchema = type({
  'condition?': SearchConditionSeriesSchema,
  'fullTextSearch?': 'string',
})

export type SeriesSearchSchema = typeof SeriesSearchSchema.infer

export const SettingMultiSourceIntegerSchema = type({
  'configurationSource?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'databaseSource?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'effectiveValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SettingMultiSourceIntegerSchema = typeof SettingMultiSourceIntegerSchema.infer

export const SettingMultiSourceStringSchema = type({
  'configurationSource?': 'string',
  'databaseSource?': 'string',
  'effectiveValue?': 'string',
})

export type SettingMultiSourceStringSchema = typeof SettingMultiSourceStringSchema.infer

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
})

export type SettingsDtoSchema = typeof SettingsDtoSchema.infer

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
}).describe("Fields to update. You can omit fields you don't want to update.")

export type SettingsUpdateDtoSchema = typeof SettingsUpdateDtoSchema.infer

export const SharedLibrariesUpdateDtoSchema = type({
  all: 'boolean',
  libraryIds: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type SharedLibrariesUpdateDtoSchema = typeof SharedLibrariesUpdateDtoSchema.infer

export const StreamingResponseBodySchema = type('unknown')

export type StreamingResponseBodySchema = typeof StreamingResponseBodySchema.infer

export const TachiyomiReadProgressDtoSchema = type({
  booksCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksInProgressCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksReadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksUnreadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lastReadContinuousIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TachiyomiReadProgressDtoSchema = typeof TachiyomiReadProgressDtoSchema.infer

export const TachiyomiReadProgressUpdateDtoSchema = type({
  lastBookRead: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TachiyomiReadProgressUpdateDtoSchema = typeof TachiyomiReadProgressUpdateDtoSchema.infer

export const TachiyomiReadProgressUpdateV2DtoSchema = type({
  lastBookNumberSortRead: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
})

export type TachiyomiReadProgressUpdateV2DtoSchema =
  typeof TachiyomiReadProgressUpdateV2DtoSchema.infer

export const TachiyomiReadProgressV2DtoSchema = type({
  booksCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksInProgressCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksReadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksUnreadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lastReadContinuousNumberSort: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  maxNumberSort: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type TachiyomiReadProgressV2DtoSchema = typeof TachiyomiReadProgressV2DtoSchema.infer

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
})

export type ThumbnailBookDtoSchema = typeof ThumbnailBookDtoSchema.infer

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
})

export type ThumbnailReadListDtoSchema = typeof ThumbnailReadListDtoSchema.infer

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
})

export type ThumbnailSeriesCollectionDtoSchema = typeof ThumbnailSeriesCollectionDtoSchema.infer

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
})

export type ThumbnailSeriesDtoSchema = typeof ThumbnailSeriesDtoSchema.infer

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
})

export type TransientBookDtoSchema = typeof TransientBookDtoSchema.infer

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
})

export type UserCreationDtoSchema = typeof UserCreationDtoSchema.infer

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
})

export type UserDtoSchema = typeof UserDtoSchema.infer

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
})

export type UserUpdateDtoSchema = typeof UserUpdateDtoSchema.infer

export const ViolationSchema = type({ 'fieldName?': 'string', 'message?': 'string' })

export type ViolationSchema = typeof ViolationSchema.infer

export const ValidationErrorResponseSchema = type({ violations: type(ViolationSchema).array() })

export type ValidationErrorResponseSchema = typeof ValidationErrorResponseSchema.infer

export const WPLinkDtoSchema = type({
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'href?': 'string',
  properties: type({ '[string]': type({ '[string]': 'unknown' }) }),
  'rel?': 'string',
  'templated?': 'boolean',
  'title?': 'string',
  'type?': 'string',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type WPLinkDtoSchema = typeof WPLinkDtoSchema.infer

export const WPContributorDtoSchema = type({
  links: type(WPLinkDtoSchema).array(),
  name: 'string',
  'position?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type WPContributorDtoSchema = typeof WPContributorDtoSchema.infer

export const WPBelongsToDtoSchema = type({
  collection: type(WPContributorDtoSchema).array(),
  series: type(WPContributorDtoSchema).array(),
})

export type WPBelongsToDtoSchema = typeof WPBelongsToDtoSchema.infer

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
})

export type WPMetadataDtoSchema = typeof WPMetadataDtoSchema.infer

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
})

export type WPPublicationDtoSchema = typeof WPPublicationDtoSchema.infer
