import { initTRPC, TRPCError } from '@trpc/server'
import {
  SendersAddDomainRequestSchema,
  SendersCheckDomainRequestSchema,
  SendersDeleteDomainRequestSchema,
  SendersDomainsRequestSchema,
  SendersDomainsResponseSchema,
  SendersInfoRequestSchema,
  SendersInfoResponseSchema,
  SendersListRequestSchema,
  SendersListResponseSchema,
  SendersSenderDomainSchema,
  SendersTimeSeriesRequestSchema,
  SendersTimeSeriesResponseSchema,
  SendersVerifyDomainRequestSchema,
  SendersVerifyDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sendersRouter = t.router({
  postSendersList: t.procedure
    .input(SendersListRequestSchema)
    .output(SendersListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersDomains: t.procedure
    .input(SendersDomainsRequestSchema)
    .output(SendersDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersAddDomain: t.procedure
    .input(SendersAddDomainRequestSchema)
    .output(SendersSenderDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersCheckDomain: t.procedure
    .input(SendersCheckDomainRequestSchema)
    .output(SendersSenderDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersVerifyDomain: t.procedure
    .input(SendersVerifyDomainRequestSchema)
    .output(SendersVerifyDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersInfo: t.procedure
    .input(SendersInfoRequestSchema)
    .output(SendersInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersTimeSeries: t.procedure
    .input(SendersTimeSeriesRequestSchema)
    .output(SendersTimeSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersDeleteDomain: t.procedure
    .input(SendersDeleteDomainRequestSchema)
    .output(SendersSenderDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
