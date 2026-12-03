import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const licenseeRouter = t.router({
  getLicensee: t.procedure.output(type(NetlicensingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLicensee: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicenseeLicenseeNumber: t.procedure
    .input(type({ licenseeNumber: 'string' }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseeLicenseeNumber: t.procedure
    .input(type({ licenseeNumber: 'string' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicenseeLicenseeNumber: t.procedure
    .input(type({ licenseeNumber: 'string', 'forceCascade?': 'boolean' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseeLicenseeNumberTransfer: t.procedure
    .input(type({ licenseeNumber: 'string' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseeLicenseeNumberValidate: t.procedure
    .input(type({ licenseeNumber: 'string' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
