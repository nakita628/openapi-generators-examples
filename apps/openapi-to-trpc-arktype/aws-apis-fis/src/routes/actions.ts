import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetActionResponseSchema, ListActionsResponseSchema } from '../components'

const t = initTRPC.create()

export const actionsRouter = t.router({
  getActionsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActions: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ListActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
