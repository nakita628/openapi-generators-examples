import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DomainSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure.output(type(DomainSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDomainsDomainId: t.procedure
    .input(type({ domainId: 'string.uuid' }))
    .output(DomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
