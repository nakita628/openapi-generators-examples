import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BoardSchema, PinSchema, SummaryPinSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchBoards: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'query?': 'string',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(BoardSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPartnerPins: t.procedure
    .input(
      type({
        term: 'string',
        country_code: 'string',
        'bookmark?': 'string',
        'locale?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(SummaryPinSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPins: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        query: 'string',
        'bookmark?': 'string',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(PinSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
