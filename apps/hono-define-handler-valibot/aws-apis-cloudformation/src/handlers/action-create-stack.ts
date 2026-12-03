import { Hono } from 'hono'
import { getActionCreateStackHandler, postActionCreateStackHandler } from '../routes'

export const actionCreateStackHandler = new Hono()
  .get(
    '/#Action=CreateStack',
    getActionCreateStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateStack',
    postActionCreateStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
