import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListNamedShadowsForThingResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiThingsShadowListNamedShadowsForThingThingName: t.procedure
    .input(
      type({
        thingName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': 'string',
        'pageSize?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListNamedShadowsForThingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
