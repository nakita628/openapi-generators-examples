import { Hono } from 'hono'
import {
  getCustomersHandler,
  getCustomersAccountHandler,
  getCustomersAccountAnnouncementsHandler,
  getCustomersAccountAnnouncementsAnnouncementIdHandler,
  deleteCustomersAccountAnnouncementsAnnouncementIdHandler,
} from '../routes'

export const customersHandler = new Hono()
  .get(
    '/customers',
    getCustomersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:account',
    getCustomersAccountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:account/announcements',
    getCustomersAccountAnnouncementsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:account/announcements/:announcement_id',
    getCustomersAccountAnnouncementsAnnouncementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:account/announcements/:announcement_id',
    deleteCustomersAccountAnnouncementsAnnouncementIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
