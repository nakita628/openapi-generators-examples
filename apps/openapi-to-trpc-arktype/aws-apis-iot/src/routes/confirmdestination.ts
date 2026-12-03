import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConfirmTopicRuleDestinationResponseSchema } from '../components'

const t = initTRPC.create()

export const confirmdestinationRouter = t.router({
  getConfirmdestinationConfirmationToken: t.procedure
    .input(
      type({
        confirmationToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(ConfirmTopicRuleDestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
