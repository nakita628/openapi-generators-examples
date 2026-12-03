import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DomainsSchema } from '../components'

export const domainsHandler = new Hono()
  .get('/domains/:domain_id', sValidator('param', z.object({ domain_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/domains/:domain_id',
    sValidator('param', z.object({ domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        status: z.enum(['configured', 'not_configured']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains', sValidator('json', DomainsSchema), sValidator('form', DomainsSchema), (c) => { throw new Error('Not implemented') })
