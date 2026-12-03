import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PutComponentPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutComponentPolicyRouter = t.router({
  putPutComponentPolicy: t.procedure
    .input(
      type({
        componentArn: type('string')
          .and(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          )
          .describe(
            'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
          ),
        policy: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'),
          )
          .describe('The policy to apply.'),
      }),
    )
    .output(PutComponentPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
