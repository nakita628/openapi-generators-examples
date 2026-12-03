import { t, type UnwrapSchema } from 'elysia'
import {
  CompanySchema,
  KeywordSchema,
  MovieResultSchema,
  PersonResultSchema,
  TvResultSchema,
} from '../../components/schemas'

export const SearchModel = {
  getSearchQuery: t.Object({
    query: t.String({ example: 'Mulan' }),
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getSearchResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(t.Union([MovieResultSchema, TvResultSchema, PersonResultSchema]))),
  }),
  getSearchKeywordQuery: t.Object({
    query: t.String({ example: 'christmas' }),
    page: t.Optional(t.Number({ example: 1, default: 1 })),
  }),
  getSearchKeywordResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(KeywordSchema)),
  }),
  getSearchCompanyQuery: t.Object({
    query: t.String({ example: 'Disney' }),
    page: t.Optional(t.Number({ example: 1, default: 1 })),
  }),
  getSearchCompanyResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(CompanySchema)),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
