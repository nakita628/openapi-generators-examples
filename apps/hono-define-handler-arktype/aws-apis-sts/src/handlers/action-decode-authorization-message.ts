import { Hono } from 'hono'
import {
  getActionDecodeAuthorizationMessageHandler,
  postActionDecodeAuthorizationMessageHandler,
} from '../routes'

export const actionDecodeAuthorizationMessageHandler = new Hono()
  .get(
    '/#Action=DecodeAuthorizationMessage',
    getActionDecodeAuthorizationMessageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DecodeAuthorizationMessage',
    postActionDecodeAuthorizationMessageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
