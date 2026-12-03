import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WebhookAppPortalAccessSchema, WebhookInitializationStatusSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooksOrganizationsOrganizationIdAppPortalAccess: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(WebhookAppPortalAccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksOrganizationsOrganizationIdInitializationStatus: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(WebhookInitializationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksOrganizationsOrganizationIdInitialize: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(WebhookInitializationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksOrganizationsOrganizationIdRefreshEndpoints: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
