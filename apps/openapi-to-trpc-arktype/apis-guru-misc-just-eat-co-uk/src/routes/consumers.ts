import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChannelSubscriptionsWithDerivedFieldSchema,
  CommunicationChannelsSchema,
  CommunicationPreferencesSchema,
  CommunicationTypesSchema,
  ConsumerCreateResponseSchema,
  ConsumerMarketingPreferenceSchema,
} from '../components'

const t = initTRPC.create()

export const consumersRouter = t.router({
  getConsumersTenant: t.procedure
    .input(
      type({
        tenant: 'string',
        emailAddress: 'string',
        accountType: "'registered'",
        count: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersTenant: t.procedure
    .input(
      type({
        tenant: 'string',
        emailAddress: type('string.email')
          .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
          .describe("The consumer's email address"),
        firstName: type('string')
          .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
          .describe("The consumer's first name"),
        lastName: type('string')
          .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
          .describe("The consumer's last name"),
        'marketingPreferences?': ConsumerMarketingPreferenceSchema.describe(
          'The selected marketing preferences for the consumer',
        ),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
          .describe("The consumer's password"),
        'registrationSource?': type("'Native' | 'Guest'").describe(
          'The registration source of the consumer. Australia and New Zealand only support Guest',
        ),
      }),
    )
    .output(ConsumerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersTenantMeCommunicationPreferences: t.procedure
    .input(type({ tenant: 'string' }))
    .output(CommunicationPreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersTenantMeCommunicationPreferencesType: t.procedure
    .input(type({ tenant: 'string', type: CommunicationTypesSchema }))
    .output(ChannelSubscriptionsWithDerivedFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumersTenantMeCommunicationPreferencesType: t.procedure
    .input(
      type({
        tenant: 'string',
        type: CommunicationTypesSchema,
        'subscribedChannels?': type(CommunicationChannelsSchema)
          .array()
          .describe('The list of channels that the consumer should only be subscribed to.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: t.procedure
    .input(
      type({
        tenant: 'string',
        type: CommunicationTypesSchema,
        channel: CommunicationChannelsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: t.procedure
    .input(type({ tenant: 'string', type: CommunicationTypesSchema, channel: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
