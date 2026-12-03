import { t, type UnwrapSchema } from 'elysia'
import { ErskineMayPartSchema } from '../../components/schemas'

export const ApiModel = {
  getApiChapterByChapterNumberParams: t.Object({
    chapterNumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiIndexTermBrowseQuery: t.Object({
    startLetter: t.Optional(t.String()),
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    take: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getApiIndexTermByIndexTermIdParams: t.Object({
    indexTermId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiPartResponse200: t.Array(ErskineMayPartSchema),
  getApiPartByPartNumberParams: t.Object({
    partNumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSearchIndexTermSearchResultsBySearchTermParams: t.Object({ searchTerm: t.String() }),
  getApiSearchIndexTermSearchResultsBySearchTermQuery: t.Object({
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    take: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getApiSearchParagraphByReferenceParams: t.Object({ reference: t.String() }),
  getApiSearchParagraphSearchResultsBySearchTermParams: t.Object({ searchTerm: t.String() }),
  getApiSearchParagraphSearchResultsBySearchTermQuery: t.Object({
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    take: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getApiSearchSectionSearchResultsBySearchTermParams: t.Object({ searchTerm: t.String() }),
  getApiSearchSectionSearchResultsBySearchTermQuery: t.Object({
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    take: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getApiSectionBySectionIdParams: t.Object({
    sectionId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
