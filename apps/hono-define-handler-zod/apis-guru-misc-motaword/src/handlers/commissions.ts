import { Hono } from 'hono'
import { getCommissionsHandler, postCommissionsHandler } from '../routes'

export const commissionsHandler = new Hono()
  .get(
    '/commissions',
    getCommissionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/commissions',
    postCommissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
