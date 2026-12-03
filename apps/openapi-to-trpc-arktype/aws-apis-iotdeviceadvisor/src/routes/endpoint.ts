import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const endpointRouter = t.router({
  getEndpoint: t.procedure
    .input(
      type({
        'thingArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'certificateArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(GetEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
