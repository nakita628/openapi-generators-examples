import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateFqdnRequestSchema, UpdateFqdnRequestSchema } from '../components'

export const fqdnsHandler = new Hono()
  .get(
    '/fqdns',
    sValidator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[connection_id]': v.optional(v.string()),
        'filter[fqdn]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
        'filter[port]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [5060] }),
          ),
        ),
        'filter[dns_record_type]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['a'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fqdns', sValidator('json', CreateFqdnRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fqdns/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fqdns/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fqdns/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }),
    ),
    sValidator('json', UpdateFqdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
