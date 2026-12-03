import { Hono } from 'hono'
import { getAccountSupportedPlatformsJsonHandler } from '../routes'

export const accountSupportedPlatformsJsonHandler = new Hono().get(
  '/account.supported_platforms.json',
  getAccountSupportedPlatformsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
