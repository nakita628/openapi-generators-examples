import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAddressRequestSchema, CreateAddressResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateAddressRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateAddress: t.procedure
    .input(CreateAddressRequestSchema)
    .output(CreateAddressResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
