import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const binListDownloadHandler = new Hono().get(
  '/bin-list-download',
  sValidator(
    'query',
    z.object({
      'include-iso3': z.stringbool().default(false).exactOptional(),
      'include-8digit': z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
