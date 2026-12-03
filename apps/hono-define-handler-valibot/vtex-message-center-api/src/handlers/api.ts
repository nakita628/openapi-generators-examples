import { Hono } from 'hono'
import { postApiMailServicePvtProvidersEmailProviderDkimHandler } from '../routes'

export const apiHandler = new Hono().post(
  '/api/mail-service/pvt/providers/:EmailProvider/dkim',
  postApiMailServicePvtProvidersEmailProviderDkimHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
