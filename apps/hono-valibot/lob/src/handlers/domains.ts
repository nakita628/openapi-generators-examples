import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DomainsSchema } from '../components'

export const domainsHandler = new Hono()
  .get('/domains/:domain_id', sValidator('param', v.object({ domain_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        status: v.optional(v.picklist(['configured', 'not_configured'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains', sValidator('json', DomainsSchema), sValidator('form', DomainsSchema), (c) => { throw new Error('Not implemented') })
