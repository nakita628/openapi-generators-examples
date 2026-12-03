import { Hono } from 'hono'
import { postDisassociateWebsiteAuthorizationProviderHandler } from '../routes'

export const disassociateWebsiteAuthorizationProviderHandler = new Hono().post(
  '/disassociateWebsiteAuthorizationProvider',
  postDisassociateWebsiteAuthorizationProviderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
