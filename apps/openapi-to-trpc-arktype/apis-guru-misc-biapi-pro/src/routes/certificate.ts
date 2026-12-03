import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const certificateRouter = t.router({
  getCertificateType: t.procedure
    .input(type({ type: 'string', 'expand?': 'string' }))
    .output(CertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
