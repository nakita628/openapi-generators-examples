import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sdkDownloadHandler = new Hono().get(
  '/sdk-download/:type',
  sValidator('param', type({ type: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
