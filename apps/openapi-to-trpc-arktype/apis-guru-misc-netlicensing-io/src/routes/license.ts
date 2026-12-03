import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const licenseRouter = t.router({
  getLicense: t.procedure.output(type(NetlicensingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLicense: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicenseLicenseNumber: t.procedure
    .input(type({ licenseNumber: 'string' }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseLicenseNumber: t.procedure
    .input(type({ licenseNumber: 'string' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicenseLicenseNumber: t.procedure
    .input(type({ licenseNumber: 'string' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
