import { Hono } from 'hono'
import { getAnnouncementsHandler, postAnnouncementsHandler } from '../routes'

export const announcementsHandler = new Hono()
  .get(
    '/announcements',
    getAnnouncementsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/announcements',
    postAnnouncementsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
