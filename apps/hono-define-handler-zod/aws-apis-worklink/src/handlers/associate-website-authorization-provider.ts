import { Hono } from 'hono'
import { postAssociateWebsiteAuthorizationProviderHandler } from '../routes'

export const associateWebsiteAuthorizationProviderHandler = new Hono().post(
  '/associateWebsiteAuthorizationProvider',
  postAssociateWebsiteAuthorizationProviderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
