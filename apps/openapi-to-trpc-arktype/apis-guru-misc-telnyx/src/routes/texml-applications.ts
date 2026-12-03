import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateTexmlApplicationRequestSchema,
  DtmfTypeSchema,
  FirstCommandTimeoutSchema,
  FirstCommandTimeoutSecsSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  TexmlApplicationSchema,
} from '../components'

const t = initTRPC.create()

export const texmlApplicationsRouter = t.router({
  getTexmlApplications: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[friendly_name][contains]?': 'string',
        'filter[outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    )
    .output(type({ 'data?': type(TexmlApplicationSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTexmlApplications: t.procedure
    .input(CreateTexmlApplicationRequestSchema)
    .output(type({ 'data?': TexmlApplicationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTexmlApplicationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TexmlApplicationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTexmlApplicationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TexmlApplicationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTexmlApplicationsId: t.procedure
    .input(
      type({
        id: 'string',
        'active?': ConnectionActiveSchema,
        'anchorsite_override?': AnchorsiteOverrideSchema,
        'dtmf_type?': DtmfTypeSchema,
        'first_command_timeout?': FirstCommandTimeoutSchema,
        'first_command_timeout_secs?': FirstCommandTimeoutSecsSchema,
        friendly_name: ApplicationNameSchema,
        'inbound?': type({
          'channel_limit?': type('number.integer').describe(
            'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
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
            'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
          ),
          'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
        }),
        'status_callback?': type('string.url').describe(
          'URL for Telnyx to send requests to containing information about call progress events.',
        ),
        'status_callback_method?': type("'get' | 'post'").describe(
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        ),
        'voice_fallback_url?': type('string.url').describe(
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        ),
        'voice_method?': type("'get' | 'post'").describe(
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        ),
        voice_url: type('string.url').describe(
          'URL to which Telnyx will deliver your XML Translator webhooks.',
        ),
      }),
    )
    .output(type({ 'data?': TexmlApplicationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
