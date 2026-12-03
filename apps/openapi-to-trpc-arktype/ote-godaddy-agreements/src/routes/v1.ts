import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LegalAgreementSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Agreements: t.procedure
    .input(type({ keys: 'string[]' }))
    .output(type(LegalAgreementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
