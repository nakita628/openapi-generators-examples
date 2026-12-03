import { Hono } from 'hono'
import { getActionListAccessKeysHandler, postActionListAccessKeysHandler } from '../routes'

export const actionListAccessKeysHandler = new Hono()
  .get(
    '/#Action=ListAccessKeys',
    getActionListAccessKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListAccessKeys',
    postActionListAccessKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
