import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const shortenLinkHandler = new Hono().post(
  '/ShortenLink',
  sValidator(
    'json',
    v.pipe(
      v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
      v.metadata({
        examples: [{ source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' }],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
