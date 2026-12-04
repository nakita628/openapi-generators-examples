import { Elysia, t } from 'elysia'
import {
  AdditionalComponentSchema,
  FrequencySchema,
  InsertAddressesforSubscriptionRequestSchema,
  ItemSchema,
  MetadatumSchema,
  PaymentMethodSchema,
  PlanSchema,
  PropertiesSchema,
  PurchaseSettingsSchema,
  ShippingAddressSchema,
  SkuSchema,
  UpdateSubscriptionsbySubscriptionIdRequestSchema,
  ValiditySchema,
} from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    AdditionalComponent: AdditionalComponentSchema,
    Frequency: FrequencySchema,
    InsertAddressesforSubscriptionRequest: InsertAddressesforSubscriptionRequestSchema,
    Item: ItemSchema,
    Metadatum: MetadatumSchema,
    PaymentMethod: PaymentMethodSchema,
    Plan: PlanSchema,
    Properties: PropertiesSchema,
    PurchaseSettings: PurchaseSettingsSchema,
    ShippingAddress: ShippingAddressSchema,
    Sku: SkuSchema,
    UpdateSubscriptionsbySubscriptionIdRequest: UpdateSubscriptionsbySubscriptionIdRequestSchema,
    Validity: ValiditySchema,
  })
  .get('/subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SubscriptionsModel.GetsubscriptionstocustomerQuery,
    headers: SubscriptionsModel.GetsubscriptionstocustomerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: "Retrieve customer's subscriptions",
      description:
        "Retrieves details of a given customer's subscriptions, searching by that customer's `customerId`.",
      operationId: 'Getsubscriptionstocustomer',
    },
  })
  .get('/subscriptions/list', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionsModel.GetSubscriptionListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Get Subscription List',
      description: 'Retrieves a list of Subscriptions linked to your store.',
      operationId: 'GetSubscriptionList',
    },
  })
  .get('/subscriptions/:subscriptionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.GetsubscriptionbyIdParams,
    headers: SubscriptionsModel.GetsubscriptionbyIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Retrieve subscription by ID',
      description: "Lists Subscription's details, searching by `subscriptionId`.",
      operationId: 'GetsubscriptionbyId',
    },
  })
  .patch('/subscriptions/:subscriptionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.UpdateSubscriptionsbySubscriptionIdParams,
    headers: SubscriptionsModel.UpdateSubscriptionsbySubscriptionIdHeaders,
    body: 'UpdateSubscriptionsbySubscriptionIdRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Update Subscriptions by SubscriptionId',
      description:
        'Update, add or alter information of a given Subscription, filtering by `subscriptionId`.',
      operationId: 'UpdateSubscriptionsbySubscriptionId',
    },
  })
  .post('/subscriptions/:subscriptionId/addresses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.InsertAddressesforSubscriptionParams,
    headers: SubscriptionsModel.InsertAddressesforSubscriptionHeaders,
    body: SubscriptionsModel.InsertAddressesforSubscriptionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Insert Addresses for Subscription',
      description: "Inserts address's information to complement the Subscription details.",
      operationId: 'InsertAddressesforSubscription',
    },
  })
  .patch('/subscriptions/:subscriptionId/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.CancelSubscriptionsbySubscriptionIdParams,
    headers: SubscriptionsModel.CancelSubscriptionsbySubscriptionIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Cancel Subscriptions by SubscriptionId',
      description:
        'Cancels all Subscriptions of a subscription group. This operation does not have a rollback. Once cancelled, it cannot be re-activated',
      operationId: 'CancelSubscriptionsbySubscriptionId',
    },
  })
  .get('/subscriptions/:subscriptionId/frequency-options', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.GetfrequencyoptionsbysubscriptionIdParams,
    headers: SubscriptionsModel.GetfrequencyoptionsbysubscriptionIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Get frequency options by subscriptionId',
      description: 'Lists frequency options for the Subscription, filtering by `subscriptionId`.',
      operationId: 'GetfrequencyoptionsbysubscriptionId',
    },
  })
