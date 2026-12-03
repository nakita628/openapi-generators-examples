import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnchorsiteOverrideSchema,
  ConnectionRtcpSettingsSchema,
  CreateCredentialConnectionRequestSchema,
  CredentialConnectionSchema,
  CredentialInboundSchema,
  CredentialOutboundSchema,
  DtmfTypeSchema,
  EncryptedMediaSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const credentialConnectionsRouter = t.router({
  getCredentialConnections: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[connection_name][contains]?': 'string',
        'filter[outbound.outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    )
    .output(
      type({ 'data?': type(CredentialConnectionSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCredentialConnections: t.procedure
    .input(CreateCredentialConnectionRequestSchema)
    .output(type({ 'data?': CredentialConnectionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCredentialConnectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': CredentialConnectionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCredentialConnectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': CredentialConnectionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCredentialConnectionsId: t.procedure
    .input(
      type({
        id: 'string',
        'active?': type('boolean').describe('Defaults to true'),
        'anchorsite_override?': AnchorsiteOverrideSchema,
        'connection_name?': 'string',
        'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        ),
        'dtmf_type?': DtmfTypeSchema,
        'encode_contact_header_enabled?': type('boolean').describe(
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        ),
        'encrypted_media?': EncryptedMediaSchema,
        'inbound?': CredentialInboundSchema,
        'onnet_t38_passthrough_enabled?': type('boolean').describe(
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        ),
        'outbound?': CredentialOutboundSchema,
        'password?': type('string').describe(
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
        ),
        'rtcp_settings?': ConnectionRtcpSettingsSchema,
        'sip_uri_calling_preference?': type("'disabled' | 'unrestricted' | 'internal'").describe(
          'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
        ),
        'user_name?': type('string').describe(
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
        ),
        'webhook_api_version?': type("'1' | '2'").describe(
          'Determines which webhook format will be used, Telnyx API v1 or v2.',
        ),
        'webhook_event_failover_url?': type('string.url | null').describe(
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        ),
        'webhook_event_url?': type('string.url').describe(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
          'Specifies how many seconds to wait before timing out a webhook.',
        ),
      }),
    )
    .output(type({ 'data?': CredentialConnectionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
