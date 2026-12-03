import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyCertificatesRouter = t.router({
  getActionModifyCertificates: t.procedure
    .input(
      type({
        'CertificateIdentifier?': 'string',
        'RemoveCustomerOverride?': 'boolean',
        Action: "'ModifyCertificates'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCertificates: t.procedure
    .input(type({ Action: "'ModifyCertificates'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
