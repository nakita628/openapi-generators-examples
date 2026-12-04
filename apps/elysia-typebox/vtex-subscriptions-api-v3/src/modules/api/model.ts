import { t, type UnwrapSchema } from 'elysia'
import {
  StorePlanSchema,
  SubscriptionCycleResponseSchema,
  SubscriptionGroupResponseSchema,
  SubscriptionReportSchema,
} from '../../components/schemas'

export const ApiModel = {
  getApiRnsPubCyclesQuery: t.Object({
    beginDate: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.String(), t.Null()])),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    customerEmail: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    ),
  }),
  getApiRnsPubCyclesHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPubCyclesResponse200: t.Array(SubscriptionCycleResponseSchema),
  getApiRnsPubCyclesByCycleIdParams: t.Object({ cycleId: t.Union([t.String(), t.Null()]) }),
  getApiRnsPubCyclesByCycleIdHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  postApiRnsPubCyclesByCycleIdRetryParams: t.Object({ cycleId: t.Union([t.String(), t.Null()]) }),
  postApiRnsPubCyclesByCycleIdRetryHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPubSubscriptionsQuery: t.Object({
    customerEmail: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
    addressId: t.Optional(t.Union([t.String(), t.Null()])),
    paymentId: t.Optional(t.Union([t.String(), t.Null()])),
    planId: t.Optional(t.Union([t.String(), t.Null()])),
    nextPurchaseDate: t.Optional(t.Union([t.String(), t.Null()])),
    originalOrderId: t.Optional(t.Union([t.String(), t.Null()])),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    ),
  }),
  getApiRnsPubSubscriptionsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPubSubscriptionsResponse200: t.Array(SubscriptionGroupResponseSchema),
  postApiRnsPubSubscriptionsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  postApiRnsPubSubscriptionsSimulateHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPubSubscriptionsBySubscriptionIdParams: t.Object({
    subscriptionId: t.Union([t.String(), t.Null()]),
  }),
  getApiRnsPubSubscriptionsBySubscriptionIdHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  patchApiRnsPubSubscriptionsBySubscriptionIdParams: t.Object({
    subscriptionId: t.String({ example: '4002961' }),
  }),
  patchApiRnsPubSubscriptionsBySubscriptionIdHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  postApiRnsPubSubscriptionsBySubscriptionIdItemsParams: t.Object({
    subscriptionId: t.Union([t.String(), t.Null()]),
  }),
  postApiRnsPubSubscriptionsBySubscriptionIdItemsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  deleteApiRnsPubSubscriptionsBySubscriptionIdItemsByItemIdParams: t.Object({
    subscriptionId: t.Union([t.String(), t.Null()]),
    itemId: t.Union([t.String(), t.Null()]),
  }),
  deleteApiRnsPubSubscriptionsBySubscriptionIdItemsByItemIdHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  patchApiRnsPubSubscriptionsBySubscriptionIdItemsByItemIdParams: t.Object({
    subscriptionId: t.Union([t.String(), t.Null()]),
    itemId: t.Union([t.String(), t.Null()]),
  }),
  patchApiRnsPubSubscriptionsBySubscriptionIdItemsByItemIdHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  postApiRnsPubSubscriptionsBySubscriptionIdSimulateParams: t.Object({
    subscriptionId: t.Union([t.String(), t.Null()]),
  }),
  postApiRnsPubSubscriptionsBySubscriptionIdSimulateHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPubSubscriptionsBySubscriptionIdConversationMessageParams: t.Object({
    subscriptionId: t.String({ default: '123456789abc' }),
  }),
  getApiRnsPubSubscriptionsBySubscriptionIdConversationMessageHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPubSubscriptionsBySubscriptionIdConversationMessageResponse200: t.Array(
    t.Object({
      attachmentNames: t.Optional(t.Array(t.String(), { description: 'Attachment names.' })),
      body: t.Optional(t.String({ description: "HTML content of the message's body." })),
      date: t.Optional(t.String({ description: 'Date of message.' })),
      firstWords: t.Optional(t.String({ description: 'First words of the message text.' })),
      from: t.Optional(
        t.Object(
          {
            aliasMaskType: t.Optional(t.String({ description: 'Alias mask type.' })),
            conversationRelatedTo: t.Optional(
              t.String({ description: 'ID of the subscription related to the message.' }),
            ),
            conversationSubject: t.Optional(t.String({ description: 'Subject of conversation.' })),
            email: t.Optional(t.String({ description: 'Email address.' })),
            emailAlias: t.Optional(t.String({ description: 'Email alias.' })),
            name: t.Optional(t.String({ description: 'Name.' })),
            role: t.Optional(t.String({ description: 'Role.' })),
          },
          { description: 'Information regarding the message sender.' },
        ),
      ),
      hasAttachment: t.Optional(
        t.Boolean({ description: 'Indicates whether the message has at least one attachment.' }),
      ),
      id: t.Optional(t.String({ description: 'Message ID' })),
      subject: t.Optional(t.String({ description: 'Message subject.' })),
      to: t.Optional(
        t.Array(
          t.Object({
            aliasMaskType: t.Optional(t.String({ description: 'Alias mask type.' })),
            conversationRelatedTo: t.Optional(
              t.String({ description: 'ID of the subscription related to the message.' }),
            ),
            conversationSubject: t.Optional(t.String({ description: 'Subject of conversation.' })),
            email: t.Optional(t.String({ description: 'Email address.' })),
            emailAlias: t.Optional(t.String({ description: 'Email alias.' })),
            name: t.Optional(t.String({ description: 'Name.' })),
            role: t.Optional(t.String({ description: 'Role.' })),
          }),
          { description: 'Information regarding the message receivers.' },
        ),
      ),
    }),
  ),
  getApiRnsPvtPlansQuery: t.Object({
    periodicity: t.Optional(t.Union([t.String(), t.Null()])),
    interval: t.Optional(t.Union([t.String(), t.Null()])),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    ),
  }),
  getApiRnsPvtPlansHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPvtPlansResponse200: t.Array(StorePlanSchema),
  getApiRnsPvtPlansByIdParams: t.Object({ id: t.Union([t.String(), t.Null()]) }),
  getApiRnsPvtPlansByIdHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPvtReportsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPvtReportsResponse200: t.Array(SubscriptionReportSchema),
  postApiRnsPvtReportsByReportNameDocumentsParams: t.Object({
    reportName: t.Union([t.String(), t.Null()]),
  }),
  postApiRnsPvtReportsByReportNameDocumentsQuery: t.Object({
    email: t.Optional(t.String({ default: 'receiver@email.com' })),
    beginDate: t.Optional(t.String({ default: '2022-09-01' })),
    endDate: t.Optional(t.String({ default: '2022-10-01' })),
  }),
  postApiRnsPvtReportsByReportNameDocumentsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getApiRnsPvtReportsByReportNameDocumentsByDocumentIdParams: t.Object({
    reportName: t.Union([t.String(), t.Null()]),
    documentId: t.Union([t.String(), t.Null()]),
  }),
  getApiRnsPvtReportsByReportNameDocumentsByDocumentIdHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetSettingsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  EditSettingsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
