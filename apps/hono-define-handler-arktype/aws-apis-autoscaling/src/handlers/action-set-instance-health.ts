import { Hono } from 'hono'
import { getActionSetInstanceHealthHandler, postActionSetInstanceHealthHandler } from '../routes'

export const actionSetInstanceHealthHandler = new Hono()
  .get(
    '/#Action=SetInstanceHealth',
    getActionSetInstanceHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetInstanceHealth',
    postActionSetInstanceHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
