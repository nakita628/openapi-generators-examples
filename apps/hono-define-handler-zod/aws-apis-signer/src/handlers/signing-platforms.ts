import { Hono } from 'hono'
import { getSigningPlatformsPlatformIdHandler, getSigningPlatformsHandler } from '../routes'

export const signingPlatformsHandler = new Hono()
  .get(
    '/signing-platforms/:platformId',
    getSigningPlatformsPlatformIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signing-platforms',
    getSigningPlatformsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
