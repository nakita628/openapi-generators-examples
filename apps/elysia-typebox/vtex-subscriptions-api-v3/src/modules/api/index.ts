import { Elysia, t } from 'elysia'
import {
  FrequencySchema,
  FrequencyRequestSchema,
  FrequencyResponseSchema,
  ItemAttachmentSchema,
  ItemSimulationStatusSchema,
  LogisticsInfoSchema,
  LogisticsInfoDeliveryWindowSchema,
  LogisticsInfoSLASchema,
  OrderItemSchema,
  PaymentSchema,
  PaymentDataSchema,
  PaymentFieldSchema,
  PaymentMethodResponseSchema,
  PaymentMethodThinRequestSchema,
  PeriodicitySchema,
  PlanResponseSchema,
  PlanThinRequestSchema,
  PriceTagSchema,
  PurchaseContextAvailableGiftResponseSchema,
  PurchaseContextSelectableGiftsResponseSchema,
  PurchaseDaySchema,
  PurchaseSettingsResponseSchema,
  PurchaseSettingsThinRequestSchema,
  ReportResponseSchema,
  ShippingAddressResponseSchema,
  ShippingEstimateSchema,
  SimulateMessageResponseSchema,
  SimulateResponseSchema,
  SimulateResponseVOSchema,
  SimulationItemResultSchema,
  StatusSchema,
  StorePlanSchema,
  SubscriptionCycleContextSchema,
  SubscriptionCycleItemContextSchema,
  SubscriptionCycleOrderInfoSchema,
  SubscriptionCycleResponseSchema,
  SubscriptionGroupRequestSchema,
  SubscriptionGroupResponseSchema,
  SubscriptionItemResponseSchema,
  SubscriptionReportSchema,
  SubscriptionReportParamSchema,
  SubscriptionThinItemRequestSchema,
  SubscriptionUpdateRequestV3Schema,
  TotalizationSchema,
  TotalizationResponseSchema,
  TransactionSchema,
  UpdateItemInputSchema,
  ValidityRequestSchema,
  ValidityResponseSchema,
  SettingsSchema,
  ShippingAddressSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Frequency: FrequencySchema,
    FrequencyRequest: FrequencyRequestSchema,
    FrequencyResponse: FrequencyResponseSchema,
    ItemAttachment: ItemAttachmentSchema,
    ItemSimulationStatus: ItemSimulationStatusSchema,
    LogisticsInfo: LogisticsInfoSchema,
    LogisticsInfoDeliveryWindow: LogisticsInfoDeliveryWindowSchema,
    LogisticsInfoSLA: LogisticsInfoSLASchema,
    OrderItem: OrderItemSchema,
    Payment: PaymentSchema,
    PaymentData: PaymentDataSchema,
    PaymentField: PaymentFieldSchema,
    PaymentMethodResponse: PaymentMethodResponseSchema,
    PaymentMethodThinRequest: PaymentMethodThinRequestSchema,
    Periodicity: PeriodicitySchema,
    PlanResponse: PlanResponseSchema,
    PlanThinRequest: PlanThinRequestSchema,
    PriceTag: PriceTagSchema,
    PurchaseContextAvailableGiftResponse: PurchaseContextAvailableGiftResponseSchema,
    PurchaseContextSelectableGiftsResponse: PurchaseContextSelectableGiftsResponseSchema,
    PurchaseDay: PurchaseDaySchema,
    PurchaseSettingsResponse: PurchaseSettingsResponseSchema,
    PurchaseSettingsThinRequest: PurchaseSettingsThinRequestSchema,
    ReportResponse: ReportResponseSchema,
    ShippingAddressResponse: ShippingAddressResponseSchema,
    ShippingEstimate: ShippingEstimateSchema,
    SimulateMessageResponse: SimulateMessageResponseSchema,
    SimulateResponse: SimulateResponseSchema,
    SimulateResponseVO: SimulateResponseVOSchema,
    SimulationItemResult: SimulationItemResultSchema,
    Status: StatusSchema,
    StorePlan: StorePlanSchema,
    SubscriptionCycleContext: SubscriptionCycleContextSchema,
    SubscriptionCycleItemContext: SubscriptionCycleItemContextSchema,
    SubscriptionCycleOrderInfo: SubscriptionCycleOrderInfoSchema,
    SubscriptionCycleResponse: SubscriptionCycleResponseSchema,
    SubscriptionGroupRequest: SubscriptionGroupRequestSchema,
    SubscriptionGroupResponse: SubscriptionGroupResponseSchema,
    SubscriptionItemResponse: SubscriptionItemResponseSchema,
    SubscriptionReport: SubscriptionReportSchema,
    SubscriptionReportParam: SubscriptionReportParamSchema,
    SubscriptionThinItemRequest: SubscriptionThinItemRequestSchema,
    SubscriptionUpdateRequestV3: SubscriptionUpdateRequestV3Schema,
    Totalization: TotalizationSchema,
    TotalizationResponse: TotalizationResponseSchema,
    Transaction: TransactionSchema,
    UpdateItemInput: UpdateItemInputSchema,
    ValidityRequest: ValidityRequestSchema,
    ValidityResponse: ValidityResponseSchema,
    Settings: SettingsSchema,
    ShippingAddress: ShippingAddressSchema,
  })
  .get('/api/rns/pub/cycles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRnsPubCyclesQuery,
    headers: ApiModel.getApiRnsPubCyclesHeaders,
    response: { 200: ApiModel.getApiRnsPubCyclesResponse200 },
    detail: {
      tags: ['Cycles'],
      summary: 'List cycles',
      description: 'List cycles filtering by some arguments.',
      operationId: 'getApiRnsPubCycles',
    },
  })
  .get('/api/rns/pub/cycles/:cycleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRnsPubCyclesByCycleIdParams,
    headers: ApiModel.getApiRnsPubCyclesByCycleIdHeaders,
    response: { 200: 'SubscriptionCycleResponse' },
    detail: {
      tags: ['Cycles'],
      summary: 'Get cycle details',
      description: 'Retrieve a specific cycle by its ID.',
      operationId: 'getApiRnsPubCyclesByCycleId',
    },
  })
  .post('/api/rns/pub/cycles/:cycleId/retry', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRnsPubCyclesByCycleIdRetryParams,
    headers: ApiModel.postApiRnsPubCyclesByCycleIdRetryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Cycles'],
      summary: 'Retry cycle',
      description:
        'Every subscription order has an execution count called cycle, which determines the position of an order counting from when the shopper subscribed. This endpoint reruns a cycle that is currently in error state.',
      operationId: 'postApiRnsPubCyclesByCycleIdRetry',
    },
  })
  .get('/api/rns/pub/subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRnsPubSubscriptionsQuery,
    headers: ApiModel.getApiRnsPubSubscriptionsHeaders,
    response: { 200: ApiModel.getApiRnsPubSubscriptionsResponse200 },
    detail: {
      tags: ['Subscriptions'],
      summary: 'List subscriptions',
      description: 'List subscriptions filtering by some arguments.',
      operationId: 'getApiRnsPubSubscriptions',
    },
  })
  .post('/api/rns/pub/subscriptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiRnsPubSubscriptionsHeaders,
    body: 'SubscriptionGroupRequest',
    response: { 201: 'SubscriptionGroupResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Create subscription',
      description: 'Create a new subscription.',
      operationId: 'postApiRnsPubSubscriptions',
    },
  })
  .post('/api/rns/pub/subscriptions/simulate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiRnsPubSubscriptionsSimulateHeaders,
    body: 'SubscriptionGroupRequest',
    response: { 200: 'SimulateResponseVO' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Calculate the current prices for the provided subscription template',
      description:
        'Simulates an order made by subscriptions on checkout and retrieves the current price for items and shipping.',
      operationId: 'postApiRnsPubSubscriptionsSimulate',
    },
  })
  .get('/api/rns/pub/subscriptions/:subscriptionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRnsPubSubscriptionsBySubscriptionIdParams,
    headers: ApiModel.getApiRnsPubSubscriptionsBySubscriptionIdHeaders,
    response: { 200: 'SubscriptionGroupResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Get subscription details',
      description: 'Retrieve a specific subscription by its ID.',
      operationId: 'getApiRnsPubSubscriptionsBySubscriptionId',
    },
  })
  .patch('/api/rns/pub/subscriptions/:subscriptionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiRnsPubSubscriptionsBySubscriptionIdParams,
    headers: ApiModel.patchApiRnsPubSubscriptionsBySubscriptionIdHeaders,
    body: 'SubscriptionUpdateRequestV3',
    response: { 200: 'SubscriptionGroupResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Update subscription',
      description: 'Update a specific subscription.',
      operationId: 'patchApiRnsPubSubscriptionsBySubscriptionId',
    },
  })
  .post('/api/rns/pub/subscriptions/:subscriptionId/items', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRnsPubSubscriptionsBySubscriptionIdItemsParams,
    headers: ApiModel.postApiRnsPubSubscriptionsBySubscriptionIdItemsHeaders,
    body: 'SubscriptionThinItemRequest',
    response: { 200: 'SubscriptionGroupResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Add item to subscription',
      description: 'Add a new item to a given subscription.',
      operationId: 'postApiRnsPubSubscriptionsBySubscriptionIdItems',
    },
  })
  .delete('/api/rns/pub/subscriptions/:subscriptionId/items/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRnsPubSubscriptionsBySubscriptionIdItemsByItemIdParams,
    headers: ApiModel.deleteApiRnsPubSubscriptionsBySubscriptionIdItemsByItemIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Remove items from a subscription.',
      description: 'Removes a specific item from a given subscription',
      operationId: 'deleteApiRnsPubSubscriptionsBySubscriptionIdItemsByItemId',
    },
  })
  .patch(
    '/api/rns/pub/subscriptions/:subscriptionId/items/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchApiRnsPubSubscriptionsBySubscriptionIdItemsByItemIdParams,
      headers: ApiModel.patchApiRnsPubSubscriptionsBySubscriptionIdItemsByItemIdHeaders,
      body: 'UpdateItemInput',
      response: { 200: 'SubscriptionGroupResponse' },
      detail: {
        tags: ['Subscriptions'],
        summary: 'Edit items on a subscription.',
        description: 'Edit a given item on a specific subscription',
        operationId: 'patchApiRnsPubSubscriptionsBySubscriptionIdItemsByItemId',
      },
    },
  )
  .post('/api/rns/pub/subscriptions/:subscriptionId/simulate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRnsPubSubscriptionsBySubscriptionIdSimulateParams,
    headers: ApiModel.postApiRnsPubSubscriptionsBySubscriptionIdSimulateHeaders,
    response: { 200: 'SimulateResponseVO' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Calculate the current prices for a specific subscription',
      description:
        'Simulates an order made by the specific subscription on checkout and retrieves the current price for items and shipping.',
      operationId: 'postApiRnsPubSubscriptionsBySubscriptionIdSimulate',
    },
  })
  .get(
    '/api/rns/pub/subscriptions/:subscriptionId/conversation-message',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApiRnsPubSubscriptionsBySubscriptionIdConversationMessageParams,
      headers: ApiModel.getApiRnsPubSubscriptionsBySubscriptionIdConversationMessageHeaders,
      response: {
        200: ApiModel.getApiRnsPubSubscriptionsBySubscriptionIdConversationMessageResponse200,
      },
      detail: {
        tags: ['Subscriptions'],
        summary: 'Get conversation messages',
        description:
          'Retrieve all conversation messages sent to a customer regarding a given subscription.',
        operationId: 'getApiRnsPubSubscriptionsBySubscriptionIdConversationMessage',
      },
    },
  )
  .get('/api/rns/pvt/plans', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRnsPvtPlansQuery,
    headers: ApiModel.getApiRnsPvtPlansHeaders,
    response: { 200: ApiModel.getApiRnsPvtPlansResponse200 },
    detail: {
      tags: ['Plans'],
      summary: 'List plans',
      description: 'List plans filtering by some arguments.',
      operationId: 'getApiRnsPvtPlans',
    },
  })
  .get('/api/rns/pvt/plans/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRnsPvtPlansByIdParams,
    headers: ApiModel.getApiRnsPvtPlansByIdHeaders,
    response: { 200: 'StorePlan' },
    detail: {
      tags: ['Plans'],
      summary: 'Get plan details',
      description: 'This endpoint retrieves a specific plan by its ID.',
      operationId: 'getApiRnsPvtPlansById',
    },
  })
  .get('/api/rns/pvt/reports', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiRnsPvtReportsHeaders,
    response: { 200: ApiModel.getApiRnsPvtReportsResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'List report templates',
      description: 'List all report templates available.',
      operationId: 'getApiRnsPvtReports',
    },
  })
  .post('/api/rns/pvt/reports/:reportName/documents', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRnsPvtReportsByReportNameDocumentsParams,
    query: ApiModel.postApiRnsPvtReportsByReportNameDocumentsQuery,
    headers: ApiModel.postApiRnsPvtReportsByReportNameDocumentsHeaders,
    response: { 200: 'ReportResponse' },
    detail: {
      tags: ['Reports'],
      summary: 'Generate report',
      description:
        'This endpoint creates a new report in the format of a CSV file and sends it via email. You can generate one of the following reports: \n\n - subscriptionsWithStatus \n\n - subscriptionsScheduledBetweenDate \n\n - subscriptionsUpdatedBetweenDate \n\n - subscriptionsCreatedBetweenDate \n\n - executionsBetweenDate',
      operationId: 'postApiRnsPvtReportsByReportNameDocuments',
    },
  })
  .get('/api/rns/pvt/reports/:reportName/documents/:documentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRnsPvtReportsByReportNameDocumentsByDocumentIdParams,
    headers: ApiModel.getApiRnsPvtReportsByReportNameDocumentsByDocumentIdHeaders,
    response: { 200: 'ReportResponse' },
    detail: {
      tags: ['Reports'],
      summary: 'Get report document details',
      description: 'Retrieve a specific report document by its Id.',
      operationId: 'getApiRnsPvtReportsByReportNameDocumentsByDocumentId',
    },
  })
  .get('/api/rns/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetSettingsHeaders,
    response: { 200: 'Settings' },
    detail: {
      tags: ['Settings'],
      summary: 'Get Subscription Settings',
      description: 'List the details of the settings of a given subscription.',
      operationId: 'GetSettings',
    },
  })
  .post('/api/rns/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.EditSettingsHeaders,
    body: 'Settings',
    response: { 200: 'Settings' },
    detail: {
      tags: ['Settings'],
      summary: 'Edit Subscriptions settings',
      description: 'Edits Subscriptions settings in your store.',
      operationId: 'EditSettings',
    },
  })
