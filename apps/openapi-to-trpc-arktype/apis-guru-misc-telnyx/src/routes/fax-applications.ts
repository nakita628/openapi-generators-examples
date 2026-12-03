import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateFaxApplicationRequestSchema,
  FaxApplicationSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  WebhookEventFailoverUrlSchema,
  WebhookEventUrlSchema,
  WebhookTimeoutSecsSchema,
} from '../components'

const t = initTRPC.create()

export const faxApplicationsRouter = t.router({
  getFaxApplications: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[application_name][contains]?': 'string',
        'filter[outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    )
    .output(type({ 'data?': type(FaxApplicationSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxApplications: t.procedure
    .input(CreateFaxApplicationRequestSchema)
    .output(type({ 'data?': FaxApplicationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxApplicationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': FaxApplicationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxApplicationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': FaxApplicationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFaxApplicationsId: t.procedure
    .input(
      type({
        id: 'string',
        'active?': ConnectionActiveSchema,
        'anchorsite_override?': AnchorsiteOverrideSchema,
        application_name: ApplicationNameSchema,
        'inbound?': type({
          'channel_limit?': type('number.integer').describe(
            'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
          ),
          'sip_subdomain?': type('string').describe(
            'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
          ),
          'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
            'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
          ),
        }),
        'outbound?': type({
          'channel_limit?': type('number.integer').describe(
            'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
          ),
          'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
        }),
        'webhook_event_failover_url?': WebhookEventFailoverUrlSchema,
        webhook_event_url: WebhookEventUrlSchema,
        'webhook_timeout_secs?': WebhookTimeoutSecsSchema,
      }),
    )
    .output(type({ 'data?': FaxApplicationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
