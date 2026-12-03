import { Elysia, t } from 'elysia'
import {
  AddrecurrenceitemRequestSchema,
  FrequencySchema,
  ItemSchema,
  ReindexrecurrenceRequestSchema,
  UpdatepartialrecurrenceRequestSchema,
  UpdaterecurrenceRequestSchema,
  UpdaterecurrencesettingsRequestSchema,
} from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    AddrecurrenceitemRequest: AddrecurrenceitemRequestSchema,
    Frequency: FrequencySchema,
    Item: ItemSchema,
    ReindexrecurrenceRequest: ReindexrecurrenceRequestSchema,
    UpdatepartialrecurrenceRequest: UpdatepartialrecurrenceRequestSchema,
    UpdaterecurrenceRequest: UpdaterecurrenceRequestSchema,
    UpdaterecurrencesettingsRequest: UpdaterecurrencesettingsRequestSchema,
  })
  .get('/subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SubscriptionsModel.GetRecurrencebyemailQuery,
    headers: SubscriptionsModel.GetRecurrencebyemailHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Get Subscriptions',
      description:
        "Retrieves a given Subscription (formerly recurrence). There are three options of filtering your Subscruptions v1. It's possible to get a list of all Subscriptions v1, by not adding any query params to your request, and simply executing a call to the url. It is also possible to list the Subscriptions by email, filtering by the email query param. And finnally, it is possible to list recurrences with failures on the last execution cycle, filtering by the cycleStatus query param.",
      operationId: 'GetRecurrencebyemail',
    },
  })
  .put('/subscriptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionsModel.UpdaterecurrenceHeaders,
    body: 'UpdaterecurrenceRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Update Subscription',
      description: 'Updates details of a given Subscription (formerly recurrence).',
      operationId: 'Updaterecurrence',
    },
  })
  .get('/subscriptions/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionsModel.GetselfrecurrenceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Get self Subscription',
      description: 'Lists details of your self Subscription (formerly Recurrence).',
      operationId: 'Getselfrecurrence',
    },
  })
  .get('/subscriptions/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionsModel.GetrecurrencesettingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Get Subscription settings',
      description: "Retrieves your store's Subscriptions' (formerly recurrence) settings.",
      operationId: 'Getrecurrencesettings',
    },
  })
  .put('/subscriptions/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionsModel.UpdaterecurrencesettingsHeaders,
    body: 'UpdaterecurrencesettingsRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Update Subscription settings',
      description:
        "Updates the Subscriptions' (formerly Recurrence) settings of your store by salesChannel and defaultSLA.",
      operationId: 'Updaterecurrencesettings',
    },
  })
  .get('/subscriptions/:recurrenceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.GetRecurrencebyrecurrenceIdParams,
    headers: SubscriptionsModel.GetRecurrencebyrecurrenceIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Get Subscription by recurrenceId',
      description: 'Retrieves a given Subscription (formerly recurrence) by recurrenceId.',
      operationId: 'GetRecurrencebyrecurrenceId',
    },
  })
  .patch('/subscriptions/:recurrenceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.UpdatepartialrecurrenceParams,
    headers: SubscriptionsModel.UpdatepartialrecurrenceHeaders,
    body: 'UpdatepartialrecurrenceRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Update partial Subscription',
      description: 'Updates partial information of a given subscription (formerly Recurrence).',
      operationId: 'Updatepartialrecurrence',
    },
  })
  .get('/subscriptions/:recurrenceId/addresses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.GetrecurrenceaddressesParams,
    headers: SubscriptionsModel.GetrecurrenceaddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Get Subscription addresses',
      description:
        'Retrieves the addresses attached to a given subscription (formerly recurrence) by recurrenceId.',
      operationId: 'Getrecurrenceaddresses',
    },
  })
  .post('/subscriptions/:recurrenceId/items', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.AddrecurrenceitemParams,
    headers: SubscriptionsModel.AddrecurrenceitemHeaders,
    body: SubscriptionsModel.AddrecurrenceitemBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Add Subscription item',
      description: 'Adds an item to a Subscription (formerly Recurrence).',
      operationId: 'Addrecurrenceitem',
    },
  })
  .patch('/subscriptions/:recurrenceId/reindex', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.ReindexrecurrenceParams,
    headers: SubscriptionsModel.ReindexrecurrenceHeaders,
    body: SubscriptionsModel.ReindexrecurrenceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Reindex Subscription',
      description:
        'Alters the frequency of a given Subscription (formerly Recurrence) by changing period and interval.',
      operationId: 'Reindexrecurrence',
    },
  })
  .get('/subscriptions/:recurrenceId/accounts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.GetpaymentaccountsParams,
    headers: SubscriptionsModel.GetpaymentaccountsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Miscellaneous'],
      summary: 'Get payment accounts',
      description:
        'Lists payment accounts of a given Subscription (formerly Recurrence) by recurrenceId.',
      operationId: 'Getpaymentaccounts',
    },
  })
