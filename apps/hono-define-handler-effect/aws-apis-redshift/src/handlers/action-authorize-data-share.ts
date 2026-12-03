import { Hono } from 'hono'
import { getActionAuthorizeDataShareHandler, postActionAuthorizeDataShareHandler } from '../routes'

export const actionAuthorizeDataShareHandler = new Hono()
  .get(
    '/#Action=AuthorizeDataShare',
    getActionAuthorizeDataShareHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AuthorizeDataShare',
    postActionAuthorizeDataShareHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
