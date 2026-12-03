import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnchorsiteOverrideSchema,
  ConnectionRtcpSettingsSchema,
  CreateIpConnectionRequestSchema,
  DtmfTypeSchema,
  EncryptedMediaSchema,
  InboundIpSchema,
  IpConnectionSchema,
  OutboundIpSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const ipConnectionsRouter = t.router({
  getIpConnections: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[connection_name][contains]?': 'string',
        'filter[outbound.outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    )
    .output(type({ 'data?': type(IpConnectionSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpConnections: t.procedure
    .input(CreateIpConnectionRequestSchema)
    .output(type({ 'data?': IpConnectionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpConnectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': IpConnectionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpConnectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': IpConnectionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpConnectionsId: t.procedure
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
        'inbound?': InboundIpSchema,
        'onnet_t38_passthrough_enabled?': type('boolean').describe(
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        ),
        'outbound?': OutboundIpSchema,
        'rtcp_settings?': ConnectionRtcpSettingsSchema,
        'transport_protocol?': type("'UDP' | 'TCP' | 'TLS'").describe(
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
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
    .output(type({ 'data?': IpConnectionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
