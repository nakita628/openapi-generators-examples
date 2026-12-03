import { Hono } from 'hono'
import { getActionTestFailoverHandler, postActionTestFailoverHandler } from '../routes'

export const actionTestFailoverHandler = new Hono()
  .get(
    '/#Action=TestFailover',
    getActionTestFailoverHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TestFailover',
    postActionTestFailoverHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
