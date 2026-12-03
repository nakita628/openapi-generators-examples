import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteAlertResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteAlertRouter = t.router({
  postDeleteAlert: t.procedure
    .input(
      type({
        AlertArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the alert to delete.'),
      }),
    )
    .output(DeleteAlertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
