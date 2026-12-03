import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IntegrationLogsRequestCreateSchema,
  IntegrationMetadataCreateSchema,
  IntegrationMetadataSchema,
  IntegrationRecordSchema,
  MessageResponseSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure
    .input(
      type({ 'bookmark?': 'string', 'page_size?': 'number.integer >= 1 & number.integer <= 250' }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(IntegrationRecordSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsCommerce: t.procedure
    .input(IntegrationMetadataCreateSchema)
    .output(IntegrationMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsCommerceExternalBusinessId: t.procedure
    .input(type({ external_business_id: 'string' }))
    .output(IntegrationMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsCommerceExternalBusinessId: t.procedure
    .input(type({ external_business_id: 'string' }))
    .output(IntegrationMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsCommerceExternalBusinessId: t.procedure
    .input(
      type({
        external_business_id: 'string',
        'additional_id_1?': 'string',
        'connected_advertiser_id?': 'string',
        'connected_lba_id?': 'string',
        'connected_merchant_id?': 'string',
        'connected_tag_id?': 'string',
        'partner_access_token?': 'string',
        'partner_access_token_expiry?': 'number',
        'partner_metadata?': 'string',
        'partner_primary_email?': 'string',
        'partner_refresh_token?': 'string',
        'partner_refresh_token_expiry?': 'number',
        'scopes?': 'string',
      }),
    )
    .output(IntegrationMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsLogs: t.procedure
    .input(IntegrationLogsRequestCreateSchema)
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsId: t.procedure
    .input(type({ id: PinterestLibIntegerFormatTypeSchema }))
    .output(IntegrationRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
