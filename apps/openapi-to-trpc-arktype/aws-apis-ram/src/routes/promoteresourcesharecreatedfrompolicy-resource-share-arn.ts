import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PromoteResourceShareCreatedFromPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const promoteresourcesharecreatedfrompolicyResourceShareArnRouter = t.router({
  postPromoteresourcesharecreatedfrompolicyResourceShareArn: t.procedure
    .input(type({ resourceShareArn: 'string' }))
    .output(PromoteResourceShareCreatedFromPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
