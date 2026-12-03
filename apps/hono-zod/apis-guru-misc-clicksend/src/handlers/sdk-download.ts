import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sdkDownloadHandler = new Hono().get(
  '/sdk-download/:type',
  sValidator('param', z.object({ type: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
