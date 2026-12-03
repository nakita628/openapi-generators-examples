import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogFunctionDetailSchema,
  CatalogFunctionSchema,
  CatalogProviderSchema,
} from '../components'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogProviders: t.procedure
    .input(
      type({
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'page?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        data: type(CatalogProviderSchema).array(),
        pagination: type({
          total: 'number.integer',
          page: 'number.integer',
          limit: 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProvider: t.procedure
    .input(type({ provider: 'string' }))
    .output(type({ data: CatalogProviderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProviderFunctions: t.procedure
    .input(
      type({
        provider: 'string',
        'type?': "'sync' | 'tool'",
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'page?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        data: type(CatalogFunctionSchema).array(),
        pagination: type({
          total: 'number.integer',
          page: 'number.integer',
          limit: 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProviderFunctionsName: t.procedure
    .input(type({ provider: 'string', name: 'string', 'type?': "'sync' | 'tool'" }))
    .output(type({ data: CatalogFunctionDetailSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
