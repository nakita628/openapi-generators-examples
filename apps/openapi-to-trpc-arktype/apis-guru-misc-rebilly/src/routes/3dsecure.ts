import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ThreeDSecureSchema } from '../components'

const t = initTRPC.create()

export const _3dsecureRouter = t.router({
  get3dsecure: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(ThreeDSecureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3dsecure: t.procedure
    .input(ThreeDSecureSchema)
    .output(ThreeDSecureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3dsecureId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(ThreeDSecureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
