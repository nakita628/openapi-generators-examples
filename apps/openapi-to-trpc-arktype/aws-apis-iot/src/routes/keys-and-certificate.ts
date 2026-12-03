import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateKeysAndCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const keysAndCertificateRouter = t.router({
  postKeysAndCertificate: t.procedure
    .input(type({ 'setAsActive?': 'boolean' }))
    .output(CreateKeysAndCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
