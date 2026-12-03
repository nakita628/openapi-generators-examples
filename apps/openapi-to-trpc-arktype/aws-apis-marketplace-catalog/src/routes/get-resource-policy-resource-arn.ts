import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetResourcePolicyResourceArnRouter = t.router({
  getGetResourcePolicyResourceArn: t.procedure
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
    .output(GetResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
