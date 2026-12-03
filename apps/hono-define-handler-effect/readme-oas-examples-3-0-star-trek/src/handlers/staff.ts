import { Hono } from 'hono'
import { getStaffHandler, getStaffSearchHandler, postStaffSearchHandler } from '../routes'

export const staffHandler = new Hono()
  .get(
    '/staff',
    getStaffHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/staff/search',
    getStaffSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/staff/search',
    postStaffSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
