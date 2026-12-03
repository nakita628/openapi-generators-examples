import { Hono } from 'hono'
import { getActionGetSessionTokenHandler, postActionGetSessionTokenHandler } from '../routes'

export const actionGetSessionTokenHandler = new Hono()
  .get(
    '/#Action=GetSessionToken',
    getActionGetSessionTokenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSessionToken',
    postActionGetSessionTokenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
