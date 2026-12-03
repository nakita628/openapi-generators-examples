import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeAlertResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAlertRouter = t.router({
  postDescribeAlert: t.procedure
    .input(
      type({
        AlertArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the alert to describe.'),
      }),
    )
    .output(DescribeAlertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
