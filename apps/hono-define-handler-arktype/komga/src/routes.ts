import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AgeRestrictionDtoSchema = type({
  age: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  restriction: "'ALLOW_ONLY' | 'EXCLUDE'",
})

export type AgeRestrictionDto = typeof AgeRestrictionDtoSchema.infer

export const AgeRestrictionUpdateDtoSchema = type({
  age: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  restriction: "'ALLOW_ONLY' | 'EXCLUDE' | 'NONE'",
})

export type AgeRestrictionUpdateDto = typeof AgeRestrictionUpdateDtoSchema.infer

export const AlternateTitleDtoSchema = type({ label: 'string', title: 'string' })

export type AlternateTitleDto = typeof AlternateTitleDtoSchema.infer

export const AlternateTitleUpdateDtoSchema = type({
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  title: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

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
})

export type ApiKeyDto = typeof ApiKeyDtoSchema.infer

export const ApiKeyRequestDtoSchema = type({
  comment: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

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
})

export type AuthenticationActivityDto = typeof AuthenticationActivityDtoSchema.infer

export const AuthorDtoSchema = type({ name: 'string', role: 'string' })

export type AuthorDto = typeof AuthorDtoSchema.infer

export const AuthorUpdateDtoSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  role: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type AuthorUpdateDto = typeof AuthorUpdateDtoSchema.infer

export const MediaDtoSchema = type({
  comment: 'string',
  epubDivinaCompatible: 'boolean',
  epubIsKepub: 'boolean',
  mediaProfile: 'string',
  mediaType: 'string',
  pagesCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  status: 'string',
})

export type MediaDto = typeof MediaDtoSchema.infer

export const WebLinkDtoSchema = type({ label: 'string', url: 'string' })

export type WebLinkDto = typeof WebLinkDtoSchema.infer

export const NotableEntityDtoSchema = type({ kind: 'string', name: 'string' })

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
})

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
})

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
})

export type BookDto = typeof BookDtoSchema.infer

export const BookImportDtoSchema = type({
  'destinationName?': 'string',
  seriesId: 'string',
  sourceFile: 'string',
  'upgradeBookId?': 'string',
})

export type BookImportDto = typeof BookImportDtoSchema.infer

export const BookImportBatchDtoSchema = type({
  books: type(BookImportDtoSchema).array(),
  copyMode: "'MOVE' | 'COPY' | 'HARDLINK'",
})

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
})

export type BookMetadataAggregationDto = typeof BookMetadataAggregationDtoSchema.infer

export const WebLinkUpdateDtoSchema = type({
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'url?': 'string',
})

export type WebLinkUpdateDto = typeof WebLinkUpdateDtoSchema.infer

export const NotableEntityUpdateDtoSchema = type({
  kind: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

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
}).describe(
  "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
)

export type BookMetadataUpdateDto = typeof BookMetadataUpdateDtoSchema.infer

export const SearchOperatorIsSchema = type({ value: 'unknown' })

export type SearchOperatorIs = typeof SearchOperatorIsSchema.infer

export const SearchOperatorIsNotSchema = type({ value: 'unknown' })

export type SearchOperatorIsNot = typeof SearchOperatorIsNotSchema.infer

export const SearchOperatorEqualityStringSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityString = typeof SearchOperatorEqualityStringSchema.infer

export const SearchConditionLibraryIdSchema = type({
  libraryId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionLibraryId = typeof SearchConditionLibraryIdSchema.infer

export const SearchConditionReadListIdSchema = type({
  readListId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionReadListId = typeof SearchConditionReadListIdSchema.infer

export const SearchConditionSeriesIdSchema = type({ seriesId: SearchOperatorEqualityStringSchema })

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
}).export().SearchOperatorBooleanSchema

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
}).export().SearchOperatorIsTrueSchema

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
}).export().SearchOperatorIsFalseSchema

export type SearchOperatorIsFalse = typeof SearchOperatorIsFalseSchema.infer

export const SearchConditionDeletedSchema = type({ deleted: SearchOperatorBooleanSchema })

export type SearchConditionDeleted = typeof SearchConditionDeletedSchema.infer

export const SearchConditionOneShotSchema = type({ oneShot: SearchOperatorBooleanSchema })

export type SearchConditionOneShot = typeof SearchConditionOneShotSchema.infer

export const SearchOperatorBeginsWithSchema = type({ value: 'string' })

export type SearchOperatorBeginsWith = typeof SearchOperatorBeginsWithSchema.infer

export const SearchOperatorDoesNotBeginWithSchema = type({ value: 'string' })

export type SearchOperatorDoesNotBeginWith = typeof SearchOperatorDoesNotBeginWithSchema.infer

export const SearchOperatorContainsSchema = type({ value: 'string' })

export type SearchOperatorContains = typeof SearchOperatorContainsSchema.infer

export const SearchOperatorDoesNotContainSchema = type({ value: 'string' })

export type SearchOperatorDoesNotContain = typeof SearchOperatorDoesNotContainSchema.infer

export const SearchOperatorEndsWithSchema = type({ value: 'string' })

export type SearchOperatorEndsWith = typeof SearchOperatorEndsWithSchema.infer

export const SearchOperatorDoesNotEndWithSchema = type({ value: 'string' })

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
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorString = typeof SearchOperatorStringSchema.infer

export const SearchConditionTitleSchema = type({ title: SearchOperatorStringSchema })

export type SearchConditionTitle = typeof SearchConditionTitleSchema.infer

export const SearchOperatorBeforeSchema = type({
  dateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SearchOperatorBefore = typeof SearchOperatorBeforeSchema.infer

export const SearchOperatorAfterSchema = type({
  dateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SearchOperatorAfter = typeof SearchOperatorAfterSchema.infer

export const SearchOperatorIsInTheLastSchema = type({ duration: 'string' })

export type SearchOperatorIsInTheLast = typeof SearchOperatorIsInTheLastSchema.infer

export const SearchOperatorIsNotInTheLastSchema = type({ duration: 'string' })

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
}).export().SearchOperatorDateSchema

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
}).export().SearchOperatorIsNullSchema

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
}).export().SearchOperatorIsNotNullSchema

export type SearchOperatorIsNotNull = typeof SearchOperatorIsNotNullSchema.infer

export const SearchConditionReleaseDateSchema = type({ releaseDate: SearchOperatorDateSchema })

export type SearchConditionReleaseDate = typeof SearchConditionReleaseDateSchema.infer

export const SearchOperatorGreaterThanSchema = type({ value: 'unknown' })

export type SearchOperatorGreaterThan = typeof SearchOperatorGreaterThanSchema.infer

export const SearchOperatorLessThanSchema = type({ value: 'unknown' })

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
}).export().SearchOperatorEqualityNullableStringSchema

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
}).export().SearchOperatorIsNullTSchema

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
}).export().SearchOperatorNumericNullableIntegerSchema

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
}).export().SearchOperatorIsNotNullTSchema

export type SearchOperatorIsNotNullT = typeof SearchOperatorIsNotNullTSchema.infer

export const SearchConditionTagSchema = type({ tag: SearchOperatorEqualityNullableStringSchema })

export type SearchConditionTag = typeof SearchConditionTagSchema.infer

export const SearchOperatorNumericTFloatSchema = type(
  type(
    type(type(SearchOperatorGreaterThanSchema).and({ operator: "'greaterThan'" })).or(
      type(SearchOperatorLessThanSchema).and({ operator: "'lessThan'" }),
    ),
  ).or(type(SearchOperatorIsSchema).and({ operator: "'is'" })),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorNumericTFloat = typeof SearchOperatorNumericTFloatSchema.infer

export const SearchConditionNumberSortSchema = type({
  numberSort: SearchOperatorNumericTFloatSchema,
})

export type SearchConditionNumberSort = typeof SearchConditionNumberSortSchema.infer

export const SearchOperatorEqualityReadStatusSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityReadStatus = typeof SearchOperatorEqualityReadStatusSchema.infer

export const SearchConditionReadStatusSchema = type({
  readStatus: SearchOperatorEqualityReadStatusSchema,
})

export type SearchConditionReadStatus = typeof SearchConditionReadStatusSchema.infer

export const SearchOperatorEqualityStatusSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityStatus = typeof SearchOperatorEqualityStatusSchema.infer

export const SearchConditionMediaStatusSchema = type({
  mediaStatus: SearchOperatorEqualityStatusSchema,
})

export type SearchConditionMediaStatus = typeof SearchConditionMediaStatusSchema.infer

export const SearchOperatorEqualityMediaProfileSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityMediaProfile =
  typeof SearchOperatorEqualityMediaProfileSchema.infer

export const SearchConditionMediaProfileSchema = type({
  mediaProfile: SearchOperatorEqualityMediaProfileSchema,
})

export type SearchConditionMediaProfile = typeof SearchConditionMediaProfileSchema.infer

export const SearchOperatorEqualityAuthorMatchSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityAuthorMatch = typeof SearchOperatorEqualityAuthorMatchSchema.infer

export const SearchConditionAuthorSchema = type({ author: SearchOperatorEqualityAuthorMatchSchema })

export type SearchConditionAuthor = typeof SearchConditionAuthorSchema.infer

export const SearchOperatorEqualityNotableEntityMatchSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityNotableEntityMatch =
  typeof SearchOperatorEqualityNotableEntityMatchSchema.infer

export const SearchConditionNotableEntitySchema = type({
  notableEntity: SearchOperatorEqualityNotableEntityMatchSchema,
})

export type SearchConditionNotableEntity = typeof SearchConditionNotableEntitySchema.infer

export const SearchOperatorEqualityPosterMatchSchema = type(
  type(SearchOperatorIsSchema).and({ operator: "'is'" }),
).or(type(SearchOperatorIsNotSchema).and({ operator: "'isNot'" }))

export type SearchOperatorEqualityPosterMatch = typeof SearchOperatorEqualityPosterMatchSchema.infer

export const SearchConditionPosterSchema = type({ poster: SearchOperatorEqualityPosterMatchSchema })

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
}).export().SearchConditionBookSchema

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
}).export().SearchConditionAnyOfBookSchema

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
}).export().SearchConditionAllOfBookSchema

export type SearchConditionAllOfBook = typeof SearchConditionAllOfBookSchema.infer

export const BookSearchSchema = type({
  'condition?': SearchConditionBookSchema,
  'fullTextSearch?': 'string',
})

export type BookSearch = typeof BookSearchSchema.infer

export const ClaimStatusSchema = type({ isClaimed: 'boolean' })

export type ClaimStatus = typeof ClaimStatusSchema.infer

export const ClientSettingDtoSchema = type({ 'allowUnauthorized?': 'boolean', value: 'string' })

export type ClientSettingDto = typeof ClientSettingDtoSchema.infer

export const ClientSettingGlobalUpdateDtoSchema = type({
  allowUnauthorized: 'boolean',
  value: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ClientSettingGlobalUpdateDto = typeof ClientSettingGlobalUpdateDtoSchema.infer

export const ClientSettingUserUpdateDtoSchema = type({
  value: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ClientSettingUserUpdateDto = typeof ClientSettingUserUpdateDtoSchema.infer

export const CollectionCreationDtoSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  ordered: 'boolean',
  seriesIds: type('string[]').and(type('unknown[] >= 1')),
})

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
})

export type CollectionDto = typeof CollectionDtoSchema.infer

export const CollectionUpdateDtoSchema = type({
  'name?': 'string',
  'ordered?': 'boolean',
  'seriesIds?': 'string[]',
})

export type CollectionUpdateDto = typeof CollectionUpdateDtoSchema.infer

export const PathDtoSchema = type({ name: 'string', path: 'string', type: 'string' })

export type PathDto = typeof PathDtoSchema.infer

export const DirectoryListingDtoSchema = type({
  directories: type(PathDtoSchema).array(),
  files: type(PathDtoSchema).array(),
  'parent?': 'string',
})

export type DirectoryListingDto = typeof DirectoryListingDtoSchema.infer

export const DirectoryRequestDtoSchema = type({ path: 'string', showFiles: 'boolean' })

export type DirectoryRequestDto = typeof DirectoryRequestDtoSchema.infer

export const GroupCountDtoSchema = type({
  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  group: 'string',
})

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
})

export type HistoricalEventDto = typeof HistoricalEventDtoSchema.infer

export const ItemAuthorDtoSchema = type({
  'name?': type('string').describe("Author's name"),
  'url?': type('string').describe('URL of a site owned by the author'),
})

export type ItemAuthorDto = typeof ItemAuthorDtoSchema.infer

export const KomgaExtensionDtoSchema = type({
  read: type('boolean').describe(
    'Whether the current item has been marked read by the current user',
  ),
})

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
})

export type ItemDto = typeof ItemDtoSchema.infer

export const JsonFeedDtoSchema = type({
  'description?': type('string').describe('Provides more detail on what the feed is about'),
  'home_page_url?': type('string').describe('URL of the resource that the feed describes'),
  items: type(ItemDtoSchema).array(),
  title: type('string').describe('Name of the feed'),
  version: type('string').describe('URL of the version of the format the feed uses'),
})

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
})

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
})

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
}).describe("Fields to update. You can omit fields you don't want to update.")

export type LibraryUpdateDto = typeof LibraryUpdateDtoSchema.infer

export const LocationSchema = type({
  fragments: 'string[]',
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'progression?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'totalProgression?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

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
})

export type MediaType = typeof MediaTypeSchema.infer

export const OAuth2ClientDtoSchema = type({ name: 'string', registrationId: 'string' })

export type OAuth2ClientDto = typeof OAuth2ClientDtoSchema.infer

export const SortObjectSchema = type({
  'empty?': 'boolean',
  'sorted?': 'boolean',
  'unsorted?': 'boolean',
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
}).describe('Paginated API response container')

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
}).describe('Paginated API response container')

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
})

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
})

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
})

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
})

export type PageString = typeof PageStringSchema.infer

export const PasswordUpdateDtoSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type PasswordUpdateDto = typeof PasswordUpdateDtoSchema.infer

export const R2DeviceSchema = type({ id: 'string', name: 'string' })

export type R2Device = typeof R2DeviceSchema.infer

export const TextSchema = type({ 'after?': 'string', 'before?': 'string', 'highlight?': 'string' })

export type Text = typeof TextSchema.infer

export const R2LocatorSchema = type({
  href: 'string',
  'koboSpan?': 'string',
  'locations?': LocationSchema,
  'text?': TextSchema,
  'title?': 'string',
  type: 'string',
})

export type R2Locator = typeof R2LocatorSchema.infer

export const R2PositionsSchema = type({
  positions: type(R2LocatorSchema).array(),
  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type R2Positions = typeof R2PositionsSchema.infer

export const R2ProgressionSchema = type({
  device: R2DeviceSchema,
  locator: R2LocatorSchema,
  modified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type R2Progression = typeof R2ProgressionSchema.infer

export const ReadListCreationDtoSchema = type({
  bookIds: type('string[]').and(type('unknown[] >= 1')),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  ordered: 'boolean',
  summary: 'string',
})

export type ReadListCreationDto = typeof ReadListCreationDtoSchema.infer

export const ReadListMatchDtoSchema = type({ errorCode: 'string', name: 'string' })

export type ReadListMatchDto = typeof ReadListMatchDtoSchema.infer

export const ReadListRequestBookDtoSchema = type({
  number: 'string',
  series: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ReadListRequestBookDto = typeof ReadListRequestBookDtoSchema.infer

export const ReadListRequestBookMatchBookDtoSchema = type({
  bookId: 'string',
  number: 'string',
  title: 'string',
})

export type ReadListRequestBookMatchBookDto = typeof ReadListRequestBookMatchBookDtoSchema.infer

export const ReadListRequestBookMatchSeriesDtoSchema = type({
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  seriesId: 'string',
  title: 'string',
})

export type ReadListRequestBookMatchSeriesDto = typeof ReadListRequestBookMatchSeriesDtoSchema.infer

export const ReadListRequestBookMatchDtoSchema = type({
  books: type(ReadListRequestBookMatchBookDtoSchema).array(),
  series: ReadListRequestBookMatchSeriesDtoSchema,
})

export type ReadListRequestBookMatchDto = typeof ReadListRequestBookMatchDtoSchema.infer

export const ReadListRequestBookMatchesDtoSchema = type({
  matches: type(ReadListRequestBookMatchDtoSchema).array(),
  request: ReadListRequestBookDtoSchema,
})

export type ReadListRequestBookMatchesDto = typeof ReadListRequestBookMatchesDtoSchema.infer

export const ReadListRequestMatchDtoSchema = type({
  errorCode: 'string',
  readListMatch: ReadListMatchDtoSchema,
  requests: type(ReadListRequestBookMatchesDtoSchema).array(),
})

export type ReadListRequestMatchDto = typeof ReadListRequestMatchDtoSchema.infer

export const ReadListUpdateDtoSchema = type({
  'bookIds?': 'string[]',
  'name?': 'string',
  'ordered?': 'boolean',
  'summary?': 'string',
})

export type ReadListUpdateDto = typeof ReadListUpdateDtoSchema.infer

export const ReadProgressUpdateDtoSchema = type({
  'completed?': 'boolean',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe(
  'page can be omitted if completed is set to true. completed can be omitted, and will be set accordingly depending on the page passed and the total number of pages in the book.',
)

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
})

export type ReleaseDto = typeof ReleaseDtoSchema.infer

export const ScanRequestDtoSchema = type({ path: 'string' })

export type ScanRequestDto = typeof ScanRequestDtoSchema.infer

export const SearchConditionAgeRatingSchema = type({
  ageRating: SearchOperatorNumericNullableIntegerSchema,
})

export type SearchConditionAgeRating = typeof SearchConditionAgeRatingSchema.infer

export const SearchConditionCollectionIdSchema = type({
  collectionId: SearchOperatorEqualityStringSchema,
})

export type SearchConditionCollectionId = typeof SearchConditionCollectionIdSchema.infer

export const SearchConditionCompleteSchema = type({ complete: SearchOperatorBooleanSchema })

export type SearchConditionComplete = typeof SearchConditionCompleteSchema.infer

export const SearchConditionTitleSortSchema = type({ titleSort: SearchOperatorStringSchema })

export type SearchConditionTitleSort = typeof SearchConditionTitleSortSchema.infer

export const SearchConditionSharingLabelSchema = type({
  sharingLabel: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionSharingLabel = typeof SearchConditionSharingLabelSchema.infer

export const SearchConditionPublisherSchema = type({
  publisher: SearchOperatorEqualityStringSchema,
})

export type SearchConditionPublisher = typeof SearchConditionPublisherSchema.infer

export const SearchConditionLanguageSchema = type({ language: SearchOperatorEqualityStringSchema })

export type SearchConditionLanguage = typeof SearchConditionLanguageSchema.infer

export const SearchConditionGenreSchema = type({
  genre: SearchOperatorEqualityNullableStringSchema,
})

export type SearchConditionGenre = typeof SearchConditionGenreSchema.infer

export const SearchConditionSeriesStatusSchema = type({
  seriesStatus: SearchOperatorEqualityStatusSchema,
})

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
}).export().SearchConditionAllOfSeriesSchema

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
}).export().SearchConditionSeriesSchema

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
}).export().SearchConditionAnyOfSeriesSchema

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
}).describe(
  "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
)

export type SeriesMetadataUpdateDto = typeof SeriesMetadataUpdateDtoSchema.infer

export const SeriesSearchSchema = type({
  'condition?': SearchConditionSeriesSchema,
  'fullTextSearch?': 'string',
})

export type SeriesSearch = typeof SeriesSearchSchema.infer

export const SettingMultiSourceIntegerSchema = type({
  'configurationSource?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'databaseSource?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'effectiveValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SettingMultiSourceInteger = typeof SettingMultiSourceIntegerSchema.infer

export const SettingMultiSourceStringSchema = type({
  'configurationSource?': 'string',
  'databaseSource?': 'string',
  'effectiveValue?': 'string',
})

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
})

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
}).describe("Fields to update. You can omit fields you don't want to update.")

export type SettingsUpdateDto = typeof SettingsUpdateDtoSchema.infer

export const SharedLibrariesUpdateDtoSchema = type({
  all: 'boolean',
  libraryIds: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type SharedLibrariesUpdateDto = typeof SharedLibrariesUpdateDtoSchema.infer

export const StreamingResponseBodySchema = type('unknown')

export type StreamingResponseBody = typeof StreamingResponseBodySchema.infer

export const TachiyomiReadProgressDtoSchema = type({
  booksCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksInProgressCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksReadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  booksUnreadCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lastReadContinuousIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TachiyomiReadProgressDto = typeof TachiyomiReadProgressDtoSchema.infer

export const TachiyomiReadProgressUpdateDtoSchema = type({
  lastBookRead: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TachiyomiReadProgressUpdateDto = typeof TachiyomiReadProgressUpdateDtoSchema.infer

export const TachiyomiReadProgressUpdateV2DtoSchema = type({
  lastBookNumberSortRead: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type UserUpdateDto = typeof UserUpdateDtoSchema.infer

export const ViolationSchema = type({ 'fieldName?': 'string', 'message?': 'string' })

export type Violation = typeof ViolationSchema.infer

export const ValidationErrorResponseSchema = type({ violations: type(ViolationSchema).array() })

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
})

export type WPLinkDto = typeof WPLinkDtoSchema.infer

export const WPContributorDtoSchema = type({
  links: type(WPLinkDtoSchema).array(),
  name: 'string',
  'position?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type WPContributorDto = typeof WPContributorDtoSchema.infer

export const WPBelongsToDtoSchema = type({
  collection: type(WPContributorDtoSchema).array(),
  series: type(WPContributorDtoSchema).array(),
})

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
})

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
})

export type WPPublicationDto = typeof WPPublicationDtoSchema.infer

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getActuatorInfoHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiLogoutHandler = defineHandler({})

export const postApiLogoutHandler = defineHandler({})

export const getApiV1AgeRatingsHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const getApiV1AnnouncementsHandler = defineHandler({
  response: { '~standard': JsonFeedDtoSchema['~standard'] },
})

export const putApiV1AnnouncementsHandler = defineHandler({
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const getApiV1AuthorsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': 'string',
      'collection_id?': 'string',
      'series_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AuthorDtoSchema).array()['~standard'] },
})

export const getApiV1AuthorsNamesHandler = defineHandler({
  query: { '~standard': type({ 'search?': 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1AuthorsRolesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1BooksHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'media_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNKNOWN' | 'ERROR' | 'READY' | 'UNSUPPORTED' | 'OUTDATED'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'released_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageBookDtoSchema['~standard'] },
})

export const getApiV1BooksDuplicatesHandler = defineHandler({
  query: {
    '~standard': type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageBookDtoSchema['~standard'] },
})

export const postApiV1BooksImportHandler = defineHandler({
  json: { '~standard': BookImportBatchDtoSchema['~standard'] },
})

export const getApiV1BooksLatestHandler = defineHandler({
  query: {
    '~standard': type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageBookDtoSchema['~standard'] },
})

export const postApiV1BooksListHandler = defineHandler({
  query: {
    '~standard': type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': BookSearchSchema['~standard'] },
  response: { '~standard': PageBookDtoSchema['~standard'] },
})

export const patchApiV1BooksMetadataHandler = defineHandler({
  json: {
    '~standard': type({ '[string]': BookMetadataUpdateDtoSchema }).describe(
      "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
    )['~standard'],
  },
})

export const getApiV1BooksOndeckHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageBookDtoSchema['~standard'] },
})

export const putApiV1BooksThumbnailsHandler = defineHandler({
  query: {
    '~standard': type({
      'for_bigger_result_only?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getApiV1BooksBookIdHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': BookDtoSchema['~standard'] },
})

export const postApiV1BooksBookIdAnalyzeHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
})

export const getApiV1BooksBookIdFileHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': StreamingResponseBodySchema['~standard'] },
})

export const deleteApiV1BooksBookIdFileHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
})

export const getApiV1BooksBookIdFileHandler2 = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': StreamingResponseBodySchema['~standard'] },
})

export const getApiV1BooksBookIdManifestHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': WPPublicationDtoSchema['~standard'] },
})

export const getApiV1BooksBookIdManifestDivinaHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': WPPublicationDtoSchema['~standard'] },
})

export const getApiV1BooksBookIdManifestEpubHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': WPPublicationDtoSchema['~standard'] },
})

export const getApiV1BooksBookIdManifestPdfHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': WPPublicationDtoSchema['~standard'] },
})

export const patchApiV1BooksBookIdMetadataHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  json: { '~standard': BookMetadataUpdateDtoSchema['~standard'] },
})

export const postApiV1BooksBookIdMetadataRefreshHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
})

export const getApiV1BooksBookIdNextHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': BookDtoSchema['~standard'] },
})

export const getApiV1BooksBookIdPagesHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': type(PageDtoSchema).array()['~standard'] },
})

export const getApiV1BooksBookIdPagesPageNumberHandler = defineHandler({
  param: {
    '~standard': type({
      bookId: 'string',
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'convert?': "'jpeg' | 'png'",
      'zero_based?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'contentNegotiation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'charset?': 'string',
            'concrete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'parameters?': type({ '[string]': 'string' }),
            'qualityValue?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            'subtype?': 'string',
            'subtypeSuffix?': 'string',
            'type?': 'string',
            'wildcardSubtype?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'wildcardType?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          }),
        ).array(),
      ),
    })['~standard'],
  },
})

export const getApiV1BooksBookIdPagesPageNumberRawHandler = defineHandler({
  param: {
    '~standard': type({
      bookId: 'string',
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV1BooksBookIdPagesPageNumberThumbnailHandler = defineHandler({
  param: {
    '~standard': type({
      bookId: 'string',
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1BooksBookIdPositionsHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': R2PositionsSchema['~standard'] },
})

export const getApiV1BooksBookIdPreviousHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': BookDtoSchema['~standard'] },
})

export const getApiV1BooksBookIdProgressionHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': R2ProgressionSchema['~standard'] },
})

export const putApiV1BooksBookIdProgressionHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  json: { '~standard': R2ProgressionSchema['~standard'] },
})

export const deleteApiV1BooksBookIdReadProgressHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
})

export const patchApiV1BooksBookIdReadProgressHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  json: { '~standard': ReadProgressUpdateDtoSchema['~standard'] },
})

export const getApiV1BooksBookIdReadlistsHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': type(ReadListDtoSchema).array()['~standard'] },
})

export const getApiV1BooksBookIdResourceResourceHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', resource: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV1BooksBookIdThumbnailHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
})

export const getApiV1BooksBookIdThumbnailsHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  response: { '~standard': type(ThumbnailBookDtoSchema).array()['~standard'] },
})

export const postApiV1BooksBookIdThumbnailsHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'selected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: { '~standard': type({ file: 'File' })['~standard'] },
  response: { '~standard': ThumbnailBookDtoSchema['~standard'] },
})

export const getApiV1BooksBookIdThumbnailsThumbnailIdHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', thumbnailId: 'string' })['~standard'] },
})

export const deleteApiV1BooksBookIdThumbnailsThumbnailIdHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', thumbnailId: 'string' })['~standard'] },
})

export const putApiV1BooksBookIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', thumbnailId: 'string' })['~standard'] },
})

export const getApiV1ClaimHandler = defineHandler({
  response: { '~standard': ClaimStatusSchema['~standard'] },
})

export const postApiV1ClaimHandler = defineHandler({
  header: {
    '~standard': type({
      'x-komga-email': 'string',
      'x-komga-password': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const deleteApiV1ClientSettingsGlobalHandler = defineHandler({
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const patchApiV1ClientSettingsGlobalHandler = defineHandler({
  json: { '~standard': type({ '[string]': ClientSettingGlobalUpdateDtoSchema })['~standard'] },
})

export const getApiV1ClientSettingsGlobalListHandler = defineHandler({
  response: { '~standard': type({ '[string]': ClientSettingDtoSchema })['~standard'] },
})

export const deleteApiV1ClientSettingsUserHandler = defineHandler({
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const patchApiV1ClientSettingsUserHandler = defineHandler({
  json: { '~standard': type({ '[string]': ClientSettingUserUpdateDtoSchema })['~standard'] },
})

export const getApiV1ClientSettingsUserListHandler = defineHandler({
  response: { '~standard': type({ '[string]': ClientSettingDtoSchema })['~standard'] },
})

export const getApiV1CollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageCollectionDtoSchema['~standard'] },
})

export const postApiV1CollectionsHandler = defineHandler({
  json: { '~standard': CollectionCreationDtoSchema['~standard'] },
  response: { '~standard': CollectionDtoSchema['~standard'] },
})

export const getApiV1CollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CollectionDtoSchema['~standard'] },
})

export const deleteApiV1CollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchApiV1CollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CollectionUpdateDtoSchema['~standard'] },
})

export const getApiV1CollectionsIdSeriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'publisher?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'language?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'age_rating?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'release_year?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'complete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageSeriesDtoSchema['~standard'] },
})

export const getApiV1CollectionsIdThumbnailHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1CollectionsIdThumbnailsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(ThumbnailSeriesCollectionDtoSchema).array()['~standard'] },
})

export const postApiV1CollectionsIdThumbnailsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'selected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: { '~standard': type({ file: 'File' })['~standard'] },
  response: { '~standard': ThumbnailSeriesCollectionDtoSchema['~standard'] },
})

export const getApiV1CollectionsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', thumbnailId: 'string' })['~standard'] },
})

export const deleteApiV1CollectionsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', thumbnailId: 'string' })['~standard'] },
})

export const putApiV1CollectionsIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: { '~standard': type({ id: 'string', thumbnailId: 'string' })['~standard'] },
})

export const postApiV1FilesystemHandler = defineHandler({
  json: { '~standard': DirectoryRequestDtoSchema['~standard'] },
  response: { '~standard': DirectoryListingDtoSchema['~standard'] },
})

export const getApiV1FontsFamiliesHandler = defineHandler({
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const getApiV1FontsResourceFontFamilyCssHandler = defineHandler({
  param: { '~standard': type({ fontFamily: 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getApiV1FontsResourceFontFamilyFontFileHandler = defineHandler({
  param: { '~standard': type({ fontFamily: 'string', fontFile: 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getApiV1GenresHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const getApiV1HistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageHistoricalEventDtoSchema['~standard'] },
})

export const getApiV1LanguagesHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const getApiV1LibrariesHandler = defineHandler({
  response: { '~standard': type(LibraryDtoSchema).array()['~standard'] },
})

export const postApiV1LibrariesHandler = defineHandler({
  json: { '~standard': LibraryCreationDtoSchema['~standard'] },
  response: { '~standard': LibraryDtoSchema['~standard'] },
})

export const getApiV1LibrariesLibraryIdHandler = defineHandler({
  param: { '~standard': type({ libraryId: 'string' })['~standard'] },
  response: { '~standard': LibraryDtoSchema['~standard'] },
})

export const putApiV1LibrariesLibraryIdHandler = defineHandler({
  param: { '~standard': type({ libraryId: 'string' })['~standard'] },
  json: { '~standard': LibraryUpdateDtoSchema['~standard'] },
})

export const deleteApiV1LibrariesLibraryIdHandler = defineHandler({
  param: { '~standard': type({ libraryId: 'string' })['~standard'] },
})

export const patchApiV1LibrariesLibraryIdHandler = defineHandler({
  param: { '~standard': type({ libraryId: 'string' })['~standard'] },
  json: { '~standard': LibraryUpdateDtoSchema['~standard'] },
})

export const postApiV1LibrariesLibraryIdAnalyzeHandler = defineHandler({
  param: { '~standard': type({ libraryId: 'string' })['~standard'] },
})

export const postApiV1LibrariesLibraryIdEmptyTrashHandler = defineHandler({
  param: { '~standard': type({ libraryId: 'string' })['~standard'] },
})

export const postApiV1LibrariesLibraryIdMetadataRefreshHandler = defineHandler({
  param: { '~standard': type({ libraryId: 'string' })['~standard'] },
})

export const postApiV1LibrariesLibraryIdScanHandler = defineHandler({
  param: { '~standard': type({ libraryId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiV1LoginSetCookieHandler = defineHandler({})

export const getApiV1Oauth2ProvidersHandler = defineHandler({
  response: { '~standard': type(OAuth2ClientDtoSchema).array()['~standard'] },
})

export const getApiV1PageHashesHandler = defineHandler({
  query: {
    '~standard': type({
      'action?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'DELETE_AUTO' | 'DELETE_MANUAL' | 'IGNORE'").array(),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PagePageHashKnownDtoSchema['~standard'] },
})

export const putApiV1PageHashesHandler = defineHandler({
  json: { '~standard': PageHashCreationDtoSchema['~standard'] },
})

export const getApiV1PageHashesUnknownHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PagePageHashUnknownDtoSchema['~standard'] },
})

export const getApiV1PageHashesUnknownPageHashThumbnailHandler = defineHandler({
  param: { '~standard': type({ pageHash: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'resize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1PageHashesPageHashHandler = defineHandler({
  param: { '~standard': type({ pageHash: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PagePageHashMatchDtoSchema['~standard'] },
})

export const postApiV1PageHashesPageHashDeleteAllHandler = defineHandler({
  param: { '~standard': type({ pageHash: 'string' })['~standard'] },
})

export const postApiV1PageHashesPageHashDeleteMatchHandler = defineHandler({
  param: { '~standard': type({ pageHash: 'string' })['~standard'] },
  json: { '~standard': PageHashMatchDtoSchema['~standard'] },
})

export const getApiV1PageHashesPageHashThumbnailHandler = defineHandler({
  param: { '~standard': type({ pageHash: 'string' })['~standard'] },
})

export const getApiV1PublishersHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const getApiV1ReadlistsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageReadListDtoSchema['~standard'] },
})

export const postApiV1ReadlistsHandler = defineHandler({
  json: { '~standard': ReadListCreationDtoSchema['~standard'] },
  response: { '~standard': ReadListDtoSchema['~standard'] },
})

export const postApiV1ReadlistsMatchComicrackHandler = defineHandler({
  form: { '~standard': type({ file: 'File' })['~standard'] },
  response: { '~standard': ReadListRequestMatchDtoSchema['~standard'] },
})

export const getApiV1ReadlistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ReadListDtoSchema['~standard'] },
})

export const deleteApiV1ReadlistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchApiV1ReadlistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ReadListUpdateDtoSchema['~standard'] },
})

export const getApiV1ReadlistsIdBooksHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'media_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNKNOWN' | 'ERROR' | 'READY' | 'UNSUPPORTED' | 'OUTDATED'").array(),
      ),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageBookDtoSchema['~standard'] },
})

export const getApiV1ReadlistsIdBooksBookIdNextHandler = defineHandler({
  param: { '~standard': type({ id: 'string', bookId: 'string' })['~standard'] },
  response: { '~standard': BookDtoSchema['~standard'] },
})

export const getApiV1ReadlistsIdBooksBookIdPreviousHandler = defineHandler({
  param: { '~standard': type({ id: 'string', bookId: 'string' })['~standard'] },
  response: { '~standard': BookDtoSchema['~standard'] },
})

export const getApiV1ReadlistsIdFileHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StreamingResponseBodySchema['~standard'] },
})

export const getApiV1ReadlistsIdReadProgressTachiyomiHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TachiyomiReadProgressDtoSchema['~standard'] },
})

export const putApiV1ReadlistsIdReadProgressTachiyomiHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': TachiyomiReadProgressUpdateDtoSchema['~standard'] },
})

export const getApiV1ReadlistsIdThumbnailHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1ReadlistsIdThumbnailsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(ThumbnailReadListDtoSchema).array()['~standard'] },
})

export const postApiV1ReadlistsIdThumbnailsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'selected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: { '~standard': type({ file: 'File' })['~standard'] },
  response: { '~standard': ThumbnailReadListDtoSchema['~standard'] },
})

export const getApiV1ReadlistsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', thumbnailId: 'string' })['~standard'] },
})

export const deleteApiV1ReadlistsIdThumbnailsThumbnailIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', thumbnailId: 'string' })['~standard'] },
})

export const putApiV1ReadlistsIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: { '~standard': type({ id: 'string', thumbnailId: 'string' })['~standard'] },
})

export const getApiV1ReleasesHandler = defineHandler({
  response: { '~standard': type(ReleaseDtoSchema).array()['~standard'] },
})

export const getApiV1SeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'collection_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'publisher?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'language?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'age_rating?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'release_year?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sharing_label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'complete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_regex?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageSeriesDtoSchema['~standard'] },
})

export const getApiV1SeriesAlphabeticalGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'collection_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'publisher?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'language?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'age_rating?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'release_year?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sharing_label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'complete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_regex?': 'string',
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(GroupCountDtoSchema).array()['~standard'] },
})

export const getApiV1SeriesLatestHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageSeriesDtoSchema['~standard'] },
})

export const postApiV1SeriesListHandler = defineHandler({
  query: {
    '~standard': type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': SeriesSearchSchema['~standard'] },
  response: { '~standard': PageSeriesDtoSchema['~standard'] },
})

export const postApiV1SeriesListAlphabeticalGroupsHandler = defineHandler({
  json: { '~standard': SeriesSearchSchema['~standard'] },
  response: { '~standard': type(GroupCountDtoSchema).array()['~standard'] },
})

export const getApiV1SeriesNewHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageSeriesDtoSchema['~standard'] },
})

export const getApiV1SeriesReleaseDatesHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const getApiV1SeriesUpdatedHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageSeriesDtoSchema['~standard'] },
})

export const getApiV1SeriesSeriesIdHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
  response: { '~standard': SeriesDtoSchema['~standard'] },
})

export const postApiV1SeriesSeriesIdAnalyzeHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
})

export const getApiV1SeriesSeriesIdBooksHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'media_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNKNOWN' | 'ERROR' | 'READY' | 'UNSUPPORTED' | 'OUTDATED'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageBookDtoSchema['~standard'] },
})

export const getApiV1SeriesSeriesIdCollectionsHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
  response: { '~standard': type(CollectionDtoSchema).array()['~standard'] },
})

export const getApiV1SeriesSeriesIdFileHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
  response: { '~standard': StreamingResponseBodySchema['~standard'] },
})

export const deleteApiV1SeriesSeriesIdFileHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
})

export const patchApiV1SeriesSeriesIdMetadataHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
  json: { '~standard': SeriesMetadataUpdateDtoSchema['~standard'] },
})

export const postApiV1SeriesSeriesIdMetadataRefreshHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
})

export const postApiV1SeriesSeriesIdReadProgressHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
})

export const deleteApiV1SeriesSeriesIdReadProgressHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
})

export const getApiV1SeriesSeriesIdThumbnailHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
})

export const getApiV1SeriesSeriesIdThumbnailsHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
  response: { '~standard': type(ThumbnailSeriesDtoSchema).array()['~standard'] },
})

export const postApiV1SeriesSeriesIdThumbnailsHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'selected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: { '~standard': type({ file: 'File' })['~standard'] },
  response: { '~standard': ThumbnailSeriesDtoSchema['~standard'] },
})

export const getApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string', thumbnailId: 'string' })['~standard'] },
})

export const deleteApiV1SeriesSeriesIdThumbnailsThumbnailIdHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string', thumbnailId: 'string' })['~standard'] },
})

export const putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string', thumbnailId: 'string' })['~standard'] },
})

export const getApiV1SettingsHandler = defineHandler({
  response: { '~standard': SettingsDtoSchema['~standard'] },
})

export const patchApiV1SettingsHandler = defineHandler({
  json: { '~standard': SettingsUpdateDtoSchema['~standard'] },
})

export const getApiV1SharingLabelsHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const deleteApiV1SyncpointsMeHandler = defineHandler({
  query: {
    '~standard': type({
      'key_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getApiV1TagsHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const getApiV1TagsBookHandler = defineHandler({
  query: {
    '~standard': type({
      'series_id?': 'string',
      'readlist_id?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const getApiV1TagsSeriesHandler = defineHandler({
  query: {
    '~standard': type({ 'library_id?': 'string', 'collection_id?': 'string' })['~standard'],
  },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const deleteApiV1TasksHandler = defineHandler({
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const postApiV1TransientBooksHandler = defineHandler({
  json: { '~standard': ScanRequestDtoSchema['~standard'] },
  response: { '~standard': type(TransientBookDtoSchema).array()['~standard'] },
})

export const postApiV1TransientBooksIdAnalyzeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TransientBookDtoSchema['~standard'] },
})

export const getApiV1TransientBooksIdPagesPageNumberHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2AgeRatingsHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageIntegerSchema['~standard'] },
})

export const getApiV2AuthorsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'role?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageAuthorDtoSchema['~standard'] },
})

export const getApiV2AuthorsNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'role?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageStringSchema['~standard'] },
})

export const getApiV2AuthorsRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageStringSchema['~standard'] },
})

export const getApiV2GenresHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageStringSchema['~standard'] },
})

export const getApiV2LanguagesHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageStringSchema['~standard'] },
})

export const getApiV2PublishersHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageStringSchema['~standard'] },
})

export const getApiV2SeriesReleaseYearsHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageStringSchema['~standard'] },
})

export const getApiV2SeriesSeriesIdReadProgressTachiyomiHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
  response: { '~standard': TachiyomiReadProgressV2DtoSchema['~standard'] },
})

export const putApiV2SeriesSeriesIdReadProgressTachiyomiHandler = defineHandler({
  param: { '~standard': type({ seriesId: 'string' })['~standard'] },
  json: { '~standard': TachiyomiReadProgressUpdateV2DtoSchema['~standard'] },
})

export const getApiV2SharingLabelsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageStringSchema['~standard'] },
})

export const getApiV2TagsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'include?': "'SERIES' | 'BOOK' | 'BOTH'",
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageStringSchema['~standard'] },
})

export const getApiV2UsersHandler = defineHandler({
  response: { '~standard': type(UserDtoSchema).array()['~standard'] },
})

export const postApiV2UsersHandler = defineHandler({
  json: { '~standard': UserCreationDtoSchema['~standard'] },
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const getApiV2UsersAuthenticationActivityHandler = defineHandler({
  query: {
    '~standard': type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageAuthenticationActivityDtoSchema['~standard'] },
})

export const getApiV2UsersMeHandler = defineHandler({
  query: {
    '~standard': type({
      'remember-me?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const getApiV2UsersMeApiKeysHandler = defineHandler({
  response: { '~standard': type(ApiKeyDtoSchema).array()['~standard'] },
})

export const postApiV2UsersMeApiKeysHandler = defineHandler({
  json: { '~standard': ApiKeyRequestDtoSchema['~standard'] },
  response: { '~standard': ApiKeyDtoSchema['~standard'] },
})

export const deleteApiV2UsersMeApiKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
})

export const getApiV2UsersMeAuthenticationActivityHandler = defineHandler({
  query: {
    '~standard': type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PageAuthenticationActivityDtoSchema['~standard'] },
})

export const patchApiV2UsersMePasswordHandler = defineHandler({
  json: { '~standard': PasswordUpdateDtoSchema['~standard'] },
})

export const deleteApiV2UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchApiV2UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UserUpdateDtoSchema['~standard'] },
})

export const getApiV2UsersIdAuthenticationActivityLatestHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'apikey_id?': 'string' })['~standard'] },
  response: { '~standard': AuthenticationActivityDtoSchema['~standard'] },
})

export const patchApiV2UsersIdPasswordHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PasswordUpdateDtoSchema['~standard'] },
})

export const getApiV3NotableEntitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'kind?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageResponseNotableEntityDtoSchema['~standard'] },
})

export const getApiV3NotableEntitiesKindsHandler = defineHandler({
  query: {
    '~standard': type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageResponseStringSchema['~standard'] },
})

export const getApiV3NotableEntitiesNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'kind?': 'string',
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PageResponseStringSchema['~standard'] },
})
