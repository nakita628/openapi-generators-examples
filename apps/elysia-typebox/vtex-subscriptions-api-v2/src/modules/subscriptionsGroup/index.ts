import { Elysia, t } from 'elysia'
import {
  AdditemsubscriptionGroupIdRequestSchema,
  AdditionalComponentSchema,
  FrequencySchema,
  InsertAddressesbygroupIdRequestSchema,
  Item1Schema,
  MetadatumSchema,
  PaymentMethodSchema,
  PlanSchema,
  PropertiesSchema,
  PurchaseSettingsSchema,
  ShippingAddressSchema,
  SkuSchema,
  UpdateSubscriptionbygroupIdRequestSchema,
  ValiditySchema,
} from '../../components/schemas'
import { SubscriptionsGroupModel } from './model'

export const subscriptionsGroup = new Elysia()
  .model({
    AdditemsubscriptionGroupIdRequest: AdditemsubscriptionGroupIdRequestSchema,
    AdditionalComponent: AdditionalComponentSchema,
    Frequency: FrequencySchema,
    InsertAddressesbygroupIdRequest: InsertAddressesbygroupIdRequestSchema,
    Item1: Item1Schema,
    Metadatum: MetadatumSchema,
    PaymentMethod: PaymentMethodSchema,
    Plan: PlanSchema,
    Properties: PropertiesSchema,
    PurchaseSettings: PurchaseSettingsSchema,
    ShippingAddress: ShippingAddressSchema,
    Sku: SkuSchema,
    UpdateSubscriptionbygroupIdRequest: UpdateSubscriptionbygroupIdRequestSchema,
    Validity: ValiditySchema,
  })
  .get('/subscriptions-group', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionsGroupModel.GetAllsubscriptiongroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'List All subscription groups',
      description: 'Retrieves all subscription groups in your store.',
      operationId: 'GetAllsubscriptiongroup',
    },
  })
  .get('/subscriptions-group/list', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionsGroupModel.GetsubscriptiongrouplistHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Get subscription group list',
      description: 'Retrieves a list of Subscription groups in your store.',
      operationId: 'Getsubscriptiongrouplist',
    },
  })
  .get('/subscriptions-group/nextPurchase/:dateStr', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.GetNextpurchaseParams,
    headers: SubscriptionsGroupModel.GetNextpurchaseHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Get Next purchase',
      description:
        "Lists details of a given subscription group's next purchase, filtering by dateStr.",
      operationId: 'GetNextpurchase',
    },
  })
  .get('/subscriptions-group/simulate/:groupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.GetSimulatebysubscriptionGroupParams,
    headers: SubscriptionsGroupModel.GetSimulatebysubscriptionGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Get Simulation by subscription-group',
      description: 'Retrieves Subscription simulations, filtering by groupId.',
      operationId: 'GetSimulatebysubscription-group',
    },
  })
  .get('/subscriptions-group/:groupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.GetSubscriptionbygroupIdParams,
    headers: SubscriptionsGroupModel.GetSubscriptionbygroupIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Get Subscription by groupId',
      description: 'Lists Subscription details, filtering by `groupId`.',
      operationId: 'GetSubscriptionbygroupId',
    },
  })
  .patch('/subscriptions-group/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.UpdateSubscriptionbygroupIdParams,
    body: 'UpdateSubscriptionbygroupIdRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Update Subscription by groupId',
      description: 'Updates a Subscription by `groupId`.',
      operationId: 'UpdateSubscriptionbygroupId',
    },
  })
  .post('/subscriptions-group/:groupId/additem', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.AdditemsubscriptionGroupIdParams,
    headers: SubscriptionsGroupModel.AdditemsubscriptionGroupIdHeaders,
    body: 'AdditemsubscriptionGroupIdRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Add Subscription item by groupId',
      description: 'Adds an SKU to a given Subscription, filtering by groupId.',
      operationId: 'Additemsubscription-groupId',
    },
  })
  .get('/subscriptions-group/:groupId/addresses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.GetaddressesbygroupIdParams,
    headers: SubscriptionsGroupModel.GetaddressesbygroupIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Get addresses by groupId',
      description: 'Lists addresses linked to a given Subscription group, filtering by groupId.',
      operationId: 'GetaddressesbygroupId',
    },
  })
  .post('/subscriptions-group/:groupId/addresses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.InsertAddressesbygroupIdParams,
    headers: SubscriptionsGroupModel.InsertAddressesbygroupIdHeaders,
    body: 'InsertAddressesbygroupIdRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Insert Addresses by groupId',
      description:
        'Insert address information of a given Subscription group, filtering by groupId.',
      operationId: 'InsertAddressesbygroupId',
    },
  })
  .patch('/subscriptions-group/:groupId/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.CancelSubscriptionbygroupIdParams,
    headers: SubscriptionsGroupModel.CancelSubscriptionbygroupIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Cancel Subscription by groupId',
      description: 'Cancels Subscription by `groupId`',
      operationId: 'CancelSubscriptionbygroupId',
    },
  })
  .get('/subscriptions-group/:groupId/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.GetConfigsubscriptionsgroupParams,
    headers: SubscriptionsGroupModel.GetConfigsubscriptionsgroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: "List Subscription group's Configuration",
      description:
        "Retrieves details about a given subscription group's configuration, filtering by groupId.",
      operationId: 'GetConfigsubscriptionsgroup',
    },
  })
  .get('/subscriptions-group/:groupId/conversation-message', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.GetConversationMessagebygroupIdParams,
    headers: SubscriptionsGroupModel.GetConversationMessagebygroupIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Get Conversation Message by groupId',
      description:
        'Retrieves the conversation of a given Subscription group, filtering by groupId.',
      operationId: 'GetConversationMessagebygroupId',
    },
  })
  .get('/subscriptions-group/:groupId/frequency-options', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.GetfrequencyoptionsbygroupIdParams,
    headers: SubscriptionsGroupModel.GetfrequencyoptionsbygroupIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Get frequency options by groupId',
      description: 'Lists frequency options of a given Subscription group, filtering by groupId.',
      operationId: 'GetfrequencyoptionsbygroupId',
    },
  })
  .get('/subscriptions-group/:groupId/payment-systems', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.GetpaymentSystembygroupIdParams,
    headers: SubscriptionsGroupModel.GetpaymentSystembygroupIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Get payment System by groupId',
      description:
        "Retrieves payment system's information of a given Subscription group, filtering by groupId.",
      operationId: 'GetpaymentSystembygroupId',
    },
  })
  .get('/subscriptions-group/:groupId/will-create', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.GetwillcreatebygroupIdParams,
    headers: SubscriptionsGroupModel.GetwillcreatebygroupIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: "List 'Will create' by groupId",
      description: "Retrieves Subscription groups listed as 'will create', filtering by groupId.",
      operationId: 'GetwillcreatebygroupId',
    },
  })
  .post('/subscriptions-group/:groupId/instances/:instanceId/retry', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsGroupModel.RetrysubscriptionbygroupIdParams,
    headers: SubscriptionsGroupModel.RetrysubscriptionbygroupIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription Group'],
      summary: 'Retry subscription by groupId',
      description:
        'Permits the retry of a Subscription group, via API, filtering by groupId and instanceId.',
      operationId: 'RetrysubscriptionbygroupId',
    },
  })
