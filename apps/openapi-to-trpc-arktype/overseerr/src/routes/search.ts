import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CompanySchema,
  KeywordSchema,
  MovieResultSchema,
  PersonResultSchema,
  TvResultSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(type({ query: 'string', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(
          type(type(MovieResultSchema).or(TvResultSchema)).or(PersonResultSchema),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchKeyword: t.procedure
    .input(type({ query: 'string', 'page?': 'number' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(KeywordSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchCompany: t.procedure
    .input(type({ query: 'string', 'page?': 'number' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(CompanySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
