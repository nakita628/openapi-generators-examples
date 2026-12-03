import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bridgeDownloadFileHandler = new Hono().get(
  '/bridge.download.file',
  sValidator('query', z.object({ whitelabel: z.stringbool().default(false).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
