import { Hono } from 'hono'
import {
  getSubscriptionsHandler,
  postSubscriptionsHandler,
  getSubscriptionsIdHandler,
  putSubscriptionsIdHandler,
  postSubscriptionsIdChangeItemsHandler,
  postSubscriptionsIdInterimInvoiceHandler,
  getSubscriptionsIdTimelineHandler,
  postSubscriptionsIdTimelineHandler,
  getSubscriptionsIdTimelineMessageIdHandler,
  deleteSubscriptionsIdTimelineMessageIdHandler,
  getSubscriptionsIdUpcomingInvoicesHandler,
  postSubscriptionsIdUpcomingInvoicesInvoiceIdIssueHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions',
    postSubscriptionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:id',
    getSubscriptionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:id',
    putSubscriptionsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:id/change-items',
    postSubscriptionsIdChangeItemsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:id/interim-invoice',
    postSubscriptionsIdInterimInvoiceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:id/timeline',
    getSubscriptionsIdTimelineHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:id/timeline',
    postSubscriptionsIdTimelineHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:id/timeline/:messageId',
    getSubscriptionsIdTimelineMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:id/timeline/:messageId',
    deleteSubscriptionsIdTimelineMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:id/upcoming-invoices',
    getSubscriptionsIdUpcomingInvoicesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:id/upcoming-invoices/:invoiceId/issue',
    postSubscriptionsIdUpcomingInvoicesInvoiceIdIssueHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
