import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLicenseVersionRequestSchema,
  CreateLicenseVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseVersionRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicenseVersion: t.procedure
    .input(CreateLicenseVersionRequestSchema)
    .output(CreateLicenseVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
