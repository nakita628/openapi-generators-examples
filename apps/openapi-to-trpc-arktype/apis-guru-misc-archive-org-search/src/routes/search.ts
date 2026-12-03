import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchV1Fields: t.procedure
    .input(type({ 'callback?': 'string' }))
    .output(type(FieldSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Organic: t.procedure
    .input(
      type({
        'q?': 'string',
        'field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'size?': 'number.integer >= 10 & number.integer <= 10000',
        'total_only?': 'boolean',
        'callback?': 'string',
      }),
    )
    .output(OrganicResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Scrape: t.procedure
    .input(
      type({
        'q?': 'string',
        'field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'sort?': type('string')
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'size?': 'number.integer >= 10 & number.integer <= 10000',
        'cursor?': 'string',
        'total_only?': 'boolean',
        'callback?': 'string',
      }),
    )
    .output(ScrapeResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
