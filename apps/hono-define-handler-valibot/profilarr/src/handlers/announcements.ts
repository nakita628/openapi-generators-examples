import { Hono } from 'hono'
import { getAnnouncementsHandler, getAnnouncementsIdHandler } from '../routes'

export const announcementsHandler = new Hono()
  .get(
    '/announcements',
    getAnnouncementsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/announcements/:id',
    getAnnouncementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
