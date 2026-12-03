import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetComponentPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetComponentPolicyComponentArnRouter = t.router({
  getGetComponentPolicyComponentArn: t.procedure
    .input(
      type({
        componentArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        ),
      }),
    )
    .output(GetComponentPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
