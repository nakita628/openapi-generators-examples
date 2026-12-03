import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddDomainRequestSchema,
  CheckDomainVerifySchema,
  DomainResponseSchema,
  GetAllDomainsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure.output(GetAllDomainsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDomains: t.procedure
    .input(AddDomainRequestSchema)
    .output(DomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsVerifyDomain: t.procedure
    .input(type({ domain: 'string' }))
    .output(DomainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsVerifyDomain: t.procedure
    .input(type({ domain: 'string' }))
    .output(CheckDomainVerifySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomain: t.procedure.input(type({ domain: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
