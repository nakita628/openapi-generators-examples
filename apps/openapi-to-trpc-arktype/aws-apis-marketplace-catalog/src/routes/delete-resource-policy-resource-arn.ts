import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteResourcePolicyResourceArnRouter = t.router({
  deleteDeleteResourcePolicyResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
