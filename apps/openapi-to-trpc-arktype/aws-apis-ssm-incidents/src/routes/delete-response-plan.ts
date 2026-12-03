import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteResponsePlanOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteResponsePlanRouter = t.router({
  postDeleteResponsePlan: t.procedure
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The Amazon Resource Name (ARN) of the response plan.'),
      }),
    )
    .output(DeleteResponsePlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
