import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const licensetemplateRouter = t.router({
  getLicensetemplate: t.procedure.output(type(NetlicensingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLicensetemplate: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicensetemplateLicenseTemplateNumber: t.procedure
    .input(type({ licenseTemplateNumber: 'string' }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicensetemplateLicenseTemplateNumber: t.procedure
    .input(type({ licenseTemplateNumber: 'string' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicensetemplateLicenseTemplateNumber: t.procedure
    .input(type({ licenseTemplateNumber: 'string', 'forceCascade?': 'boolean' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
