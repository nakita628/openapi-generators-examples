import { Hono } from 'hono'
import { getActionCreateListenerHandler, postActionCreateListenerHandler } from '../routes'

export const actionCreateListenerHandler = new Hono()
  .get(
    '/#Action=CreateListener',
    getActionCreateListenerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateListener',
    postActionCreateListenerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
