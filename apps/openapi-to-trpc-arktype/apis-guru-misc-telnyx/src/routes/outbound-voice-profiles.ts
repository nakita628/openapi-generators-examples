import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateOutboundVoiceProfileRequestSchema,
  OutboundCallRecordingSchema,
  OutboundVoiceProfileSchema,
  PaginationMetaSchema,
  ServicePlanSchema,
  TrafficTypeSchema,
  UsagePaymentMethodSchema,
} from '../components'

const t = initTRPC.create()

export const outboundVoiceProfilesRouter = t.router({
  getOutboundVoiceProfiles: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[name][contains]?': 'string',
        'sort?':
          "'enabled' | '-enabled' | 'created_at' | '-created_at' | 'name' | '-name' | 'service_plan' | '-service_plan' | 'traffic_type' | '-traffic_type' | 'usage_payment_method' | '-usage_payment_method'",
      }),
    )
    .output(
      type({ 'data?': type(OutboundVoiceProfileSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutboundVoiceProfiles: t.procedure
    .input(CreateOutboundVoiceProfileRequestSchema)
    .output(type({ 'data?': OutboundVoiceProfileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutboundVoiceProfilesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': OutboundVoiceProfileSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutboundVoiceProfilesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': OutboundVoiceProfileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutboundVoiceProfilesId: t.procedure
    .input(
      type({
        id: 'string',
        'billing_group_id?': type('string.uuid | null').describe(
          'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
        ),
        'call_recording?': OutboundCallRecordingSchema,
        'concurrent_call_limit?': type('number.integer | null').describe(
          'Must be no more than your global concurrent call limit. Null means no limit.',
        ),
        'daily_spend_limit?': type('string').describe(
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        ),
        'daily_spend_limit_enabled?': type('boolean').describe(
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        ),
        'enabled?': type('boolean').describe(
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        ),
        'max_destination_rate?': type('number').describe(
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .describe('A user-supplied name to help with organization.'),
        'service_plan?': ServicePlanSchema,
        'tags?': 'string[]',
        'traffic_type?': TrafficTypeSchema,
        'usage_payment_method?': UsagePaymentMethodSchema,
        'whitelisted_destinations?': type('string[]').describe(
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        ),
      }),
    )
    .output(type({ 'data?': OutboundVoiceProfileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
