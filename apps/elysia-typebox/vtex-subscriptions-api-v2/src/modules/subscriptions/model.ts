import { t, type UnwrapSchema } from 'elysia'
import { InsertAddressesforSubscriptionRequestSchema } from '../../components/schemas'

export const SubscriptionsModel = {
  GetsubscriptionstocustomerQuery: t.Object({
    customerId: t.String({ example: 'user@vtex.com.br' }),
  }),
  GetsubscriptionstocustomerHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSubscriptionListHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetsubscriptionbyIdParams: t.Object({ subscriptionId: t.String({ example: '1' }) }),
  GetsubscriptionbyIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateSubscriptionsbySubscriptionIdParams: t.Object({
    subscriptionId: t.String({ example: '1' }),
  }),
  UpdateSubscriptionsbySubscriptionIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InsertAddressesforSubscriptionParams: t.Object({ subscriptionId: t.String({ example: '1' }) }),
  InsertAddressesforSubscriptionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InsertAddressesforSubscriptionBody: t.Array(InsertAddressesforSubscriptionRequestSchema, {
    description: '',
  }),
  CancelSubscriptionsbySubscriptionIdParams: t.Object({
    subscriptionId: t.String({ example: '1' }),
  }),
  CancelSubscriptionsbySubscriptionIdHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetfrequencyoptionsbysubscriptionIdParams: t.Object({
    subscriptionId: t.String({ example: '1' }),
  }),
  GetfrequencyoptionsbysubscriptionIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
