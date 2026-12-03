import { t, type UnwrapSchema } from 'elysia'
import {
  PrepaidTransactionInfoSchema,
  SubscriptionFeatureSchema,
  SubscriptionInfoSchema,
  TeamInfoSchema,
} from '../../components/schemas'

export const SubscriptionsModel = {
  getSubscriptionsResponse200: t.Array(SubscriptionInfoSchema),
  getSubscriptionsBySubscriptionIdParams: t.Object({ subscriptionId: t.String() }),
  getSubscriptionsBySubscriptionIdChannelPricesParams: t.Object({ subscriptionId: t.String() }),
  getSubscriptionsBySubscriptionIdFeaturesParams: t.Object({ subscriptionId: t.String() }),
  getSubscriptionsBySubscriptionIdFeaturesResponse200: t.Array(SubscriptionFeatureSchema),
  getSubscriptionsBySubscriptionIdPrepaidBalanceParams: t.Object({ subscriptionId: t.String() }),
  getSubscriptionsBySubscriptionIdPrepaidSettingsParams: t.Object({ subscriptionId: t.String() }),
  putSubscriptionsBySubscriptionIdPrepaidSettingsParams: t.Object({ subscriptionId: t.String() }),
  getSubscriptionsBySubscriptionIdPrepaidTransactionsParams: t.Object({
    subscriptionId: t.String(),
  }),
  getSubscriptionsBySubscriptionIdPrepaidTransactionsResponse200: t.Array(
    PrepaidTransactionInfoSchema,
  ),
  putSubscriptionsBySubscriptionIdProfileParams: t.Object({ subscriptionId: t.String() }),
  getSubscriptionsBySubscriptionIdTeamsParams: t.Object({ subscriptionId: t.String() }),
  getSubscriptionsBySubscriptionIdTeamsResponse200: t.Array(TeamInfoSchema),
  getSubscriptionsBySubscriptionIdUserLicensesParams: t.Object({ subscriptionId: t.String() }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
