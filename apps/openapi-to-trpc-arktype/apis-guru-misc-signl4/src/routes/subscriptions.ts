import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChannelPriceInfoSchema,
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
  SubscriptionFeatureSchema,
  SubscriptionInfoSchema,
  TeamInfoSchema,
  UserLicenseInfoSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure.output(type(SubscriptionInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(SubscriptionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdChannelPrices: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(ChannelPriceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdFeatures: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(type(SubscriptionFeatureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdPrepaidBalance: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(PrepaidBalanceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdPrepaidSettings: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(PrepaidSettingsInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionIdPrepaidSettings: t.procedure
    .input(
      type({
        subscriptionId: 'string',
        'topUpAmount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'topUpEnabled?': 'boolean',
        'topUpLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PrepaidSettingsInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdPrepaidTransactions: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(type(PrepaidTransactionInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionIdProfile: t.procedure
    .input(type({ subscriptionId: 'string', 'name?': 'string | null' }))
    .output(SubscriptionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdTeams: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(type(TeamInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUserLicenses: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(UserLicenseInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
