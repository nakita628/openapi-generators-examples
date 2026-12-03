import { initTRPC, TRPCError } from '@trpc/server'
import {
  InboundAddDomainRequestSchema,
  InboundAddRouteRequestSchema,
  InboundCheckDomainRequestSchema,
  InboundDeleteDomainRequestSchema,
  InboundDeleteRouteRequestSchema,
  InboundDomainSchema,
  InboundDomainsRequestSchema,
  InboundDomainsResponseSchema,
  InboundRouteSchema,
  InboundRoutesRequestSchema,
  InboundRoutesResponseSchema,
  InboundSendRawRequestSchema,
  InboundSendRawResponseSchema,
  InboundUpdateRouteRequestSchema,
} from '../components'

const t = initTRPC.create()

export const inboundRouter = t.router({
  postInboundDomains: t.procedure
    .input(InboundDomainsRequestSchema)
    .output(InboundDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundAddDomain: t.procedure
    .input(InboundAddDomainRequestSchema)
    .output(InboundDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundCheckDomain: t.procedure
    .input(InboundCheckDomainRequestSchema)
    .output(InboundDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundDeleteDomain: t.procedure
    .input(InboundDeleteDomainRequestSchema)
    .output(InboundDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundRoutes: t.procedure
    .input(InboundRoutesRequestSchema)
    .output(InboundRoutesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundAddRoute: t.procedure
    .input(InboundAddRouteRequestSchema)
    .output(InboundRouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundUpdateRoute: t.procedure
    .input(InboundUpdateRouteRequestSchema)
    .output(InboundRouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundDeleteRoute: t.procedure
    .input(InboundDeleteRouteRequestSchema)
    .output(InboundRouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundSendRaw: t.procedure
    .input(InboundSendRawRequestSchema)
    .output(InboundSendRawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
