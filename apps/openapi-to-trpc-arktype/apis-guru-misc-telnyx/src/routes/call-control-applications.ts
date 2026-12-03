import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CallControlApplicationInboundSchema,
  CallControlApplicationOutboundSchema,
  CallControlApplicationSchema,
  CreateCallControlApplicationRequestSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const callControlApplicationsRouter = t.router({
  getCallControlApplications: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[application_name][contains]?': 'string',
        'filter[outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    )
    .output(
      type({ 'data?': type(CallControlApplicationSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallControlApplications: t.procedure
    .input(CreateCallControlApplicationRequestSchema)
    .output(type({ 'data?': CallControlApplicationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallControlApplicationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': CallControlApplicationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCallControlApplicationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': CallControlApplicationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCallControlApplicationsId: t.procedure
    .input(
      type({
        id: 'string',
        'active?': type('boolean').describe('Specifies whether the connection can be used.'),
        'anchorsite_override?': type
          .enumerated('"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"')
          .describe(
            "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
          ),
        application_name: type('string').describe(
          'A user-assigned name to help manage the application.',
        ),
        'dtmf_type?': type("'RFC 2833' | 'Inband' | 'SIP INFO'").describe(
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        ),
        'first_command_timeout?': type('boolean').describe(
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        ),
        'first_command_timeout_secs?': type('number.integer').describe(
          'Specifies how many seconds to wait before timing out a dial command.',
        ),
        'inbound?': CallControlApplicationInboundSchema,
        'outbound?': CallControlApplicationOutboundSchema,
        'webhook_api_version?': type("'1' | '2'").describe(
          'Determines which webhook format will be used, Telnyx API v1 or v2.',
        ),
        'webhook_event_failover_url?': type('string.url | null').describe(
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        ),
        webhook_event_url: type('string.url').describe(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
          'Specifies how many seconds to wait before timing out a webhook.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlApplicationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
