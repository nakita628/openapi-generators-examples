import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dnsHandler = new Hono()
  .get('/dns/blocking', (c) => { throw new Error('Not implemented') })
  .post(
    '/dns/blocking',
    sValidator(
      'json',
      v.intersect([
        v.object({
          blocking: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Blocking status'),
            v.metadata({ examples: [true] }),
          ),
        }),
        v.partial(
          v.object({
            timer: v.pipe(
              v.nullable(v.number()),
              v.description('Remaining seconds until blocking mode is automatically changed'),
              v.metadata({ examples: [15] }),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
