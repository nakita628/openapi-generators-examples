import { Hono } from 'hono'
import {
  getSubscriptionsHandler,
  putSubscriptionsHandler,
  getSubscriptionsMeHandler,
  getSubscriptionsSettingsHandler,
  putSubscriptionsSettingsHandler,
  getSubscriptionsRecurrenceIdHandler,
  patchSubscriptionsRecurrenceIdHandler,
  getSubscriptionsRecurrenceIdAddressesHandler,
  postSubscriptionsRecurrenceIdItemsHandler,
  patchSubscriptionsRecurrenceIdReindexHandler,
  getSubscriptionsRecurrenceidAccountsHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions',
    putSubscriptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/me',
    getSubscriptionsMeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/settings',
    getSubscriptionsSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/settings',
    putSubscriptionsSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:recurrenceId',
    getSubscriptionsRecurrenceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subscriptions/:recurrenceId',
    patchSubscriptionsRecurrenceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:recurrenceId/addresses',
    getSubscriptionsRecurrenceIdAddressesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:recurrenceId/items',
    postSubscriptionsRecurrenceIdItemsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subscriptions/:recurrenceId/reindex',
    patchSubscriptionsRecurrenceIdReindexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:recurrenceid/accounts',
    getSubscriptionsRecurrenceidAccountsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
