import { Hono } from 'hono'
import { postVerifyAccountProviderAccountIdHandler } from '../routes'

export const verifyAccountHandler = new Hono().post(
  '/verifyAccount/:providerAccountId',
  postVerifyAccountProviderAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
