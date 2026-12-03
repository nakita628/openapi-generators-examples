import { Hono } from 'hono'
import {
  getCustomersHandler,
  postCustomersHandler,
  getCustomersIdHandler,
  putCustomersIdHandler,
  deleteCustomersIdHandler,
  getCustomersIdLeadSourceHandler,
  putCustomersIdLeadSourceHandler,
  deleteCustomersIdLeadSourceHandler,
  getCustomersIdTimelineHandler,
  postCustomersIdTimelineHandler,
  getCustomersIdTimelineMessageIdHandler,
  deleteCustomersIdTimelineMessageIdHandler,
  getCustomersIdUpcomingInvoicesHandler,
} from '../routes'

export const customersHandler = new Hono()
  .get(
    '/customers',
    getCustomersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers',
    postCustomersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:id',
    getCustomersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:id',
    putCustomersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:id',
    deleteCustomersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:id/lead-source',
    getCustomersIdLeadSourceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:id/lead-source',
    putCustomersIdLeadSourceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:id/lead-source',
    deleteCustomersIdLeadSourceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:id/timeline',
    getCustomersIdTimelineHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:id/timeline',
    postCustomersIdTimelineHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:id/timeline/:messageId',
    getCustomersIdTimelineMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:id/timeline/:messageId',
    deleteCustomersIdTimelineMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:id/upcoming-invoices',
    getCustomersIdUpcomingInvoicesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
