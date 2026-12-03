import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const logsHandler = new Hono()
  .get('/logs/dnsmasq', (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/ftl',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextID: v.pipe(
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
  .get('/logs/webserver', (c) => { throw new Error('Not implemented') })
