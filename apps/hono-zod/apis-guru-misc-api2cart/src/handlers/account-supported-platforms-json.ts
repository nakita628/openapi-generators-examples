import { Hono } from 'hono'

export const accountSupportedPlatformsJsonHandler = new Hono().get(
  '/account.supported_platforms.json',
  (c) => { throw new Error('Not implemented') },
)
