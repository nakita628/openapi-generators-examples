import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAccountRequestSchema, CreateAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CreateAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CreateAccount: t.procedure
    .input(CreateAccountRequestSchema)
    .output(CreateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
