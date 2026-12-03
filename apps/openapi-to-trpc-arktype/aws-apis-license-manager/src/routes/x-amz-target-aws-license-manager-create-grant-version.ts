import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGrantVersionRequestSchema, CreateGrantVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateGrantVersionRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateGrantVersion: t.procedure
    .input(CreateGrantVersionRequestSchema)
    .output(CreateGrantVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
