import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userContentHandler = new Hono()
  .get(
    '/user-content/by-date.json',
    sValidator('query', v.partial(v.object({ date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user-content/recent.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/user-content/url.json',
    sValidator('query', v.partial(v.object({ url: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-content/user.json',
    sValidator(
      'query',
      v.partial(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
