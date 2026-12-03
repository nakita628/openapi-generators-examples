import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeletedGatewayTokenResponseSchema,
  DeletedGatewayTokensResponseSchema,
  GatewayCreateSchema,
  GatewayProvisionResponseSchema,
  GatewayResponseSchema,
  GatewayTokenResponseSchema,
  GatewayUpdateSchema,
  GatewaysResponseSchema,
  SiteCreateRequestSchema,
  SiteListResponseSchema,
  SiteResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sitesRouter = t.router({
  getSitesSiteIdGatewaysId: t.procedure
    .input(type({ site_id: 'string', id: 'string' }))
    .output(GatewayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdGatewaysId: t.procedure
    .input(type({ site_id: 'string', id: 'string', gateway: GatewayUpdateSchema }))
    .output(GatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewaysId: t.procedure
    .input(type({ site_id: 'string', id: 'string' }))
    .output(GatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteIdGatewaysId: t.procedure
    .input(type({ site_id: 'string', id: 'string', gateway: GatewayUpdateSchema }))
    .output(GatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewayTokensId: t.procedure
    .input(type({ site_id: 'string', id: 'string' }))
    .output(DeletedGatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSites: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(SiteListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSites: t.procedure
    .input(SiteCreateRequestSchema)
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesId: t.procedure
    .input(type({ id: 'string' }))
    .output(SiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesId: t.procedure
    .input(type({ id: 'string', site: type({ 'name?': type('string').describe('Site Name') }) }))
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesId: t.procedure
    .input(type({ id: 'string' }))
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesId: t.procedure
    .input(type({ id: 'string', site: type({ 'name?': type('string').describe('Site Name') }) }))
    .output(SiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewayTokens: t.procedure
    .input(type({ site_id: 'string' }))
    .output(GatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdGatewayTokens: t.procedure
    .input(type({ site_id: 'string' }))
    .output(DeletedGatewayTokensResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdGateways: t.procedure
    .input(
      type({
        site_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
        'ipv4?': 'string',
        'ipv6?': 'string',
      }),
    )
    .output(GatewaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGateways: t.procedure
    .input(
      type({
        site_id: 'string',
        'gateway?': GatewayCreateSchema,
        'issue_token?': type('boolean').describe(
          "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
        ),
      }),
    )
    .output(GatewayProvisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewaysGatewayIdTokenRotate: t.procedure
    .input(type({ site_id: 'string', gateway_id: 'string' }))
    .output(GatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdGatewaysGatewayIdToken: t.procedure
    .input(type({ site_id: 'string', gateway_id: 'string' }))
    .output(GatewayTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
