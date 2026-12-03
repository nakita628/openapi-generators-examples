import { Hono } from 'hono'
import { postCheckinHandler, deleteCheckinHandler } from '../routes'

export const checkinHandler = new Hono()
  .post(
    '/checkin',
    postCheckinHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/checkin',
    deleteCheckinHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
