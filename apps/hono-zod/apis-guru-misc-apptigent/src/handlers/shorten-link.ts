import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const shortenLinkHandler = new Hono().post(
  '/ShortenLink',
  sValidator(
    'json',
    z
      .object({ source: z.string().meta({ description: 'String variable or text value' }) })
      .meta({
        examples: [{ source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' }],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
