import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateFqdnRequestSchema, UpdateFqdnRequestSchema } from '../components'

export const fqdnsHandler = new Hono()
  .get(
    '/fqdns',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_id]': z.string().exactOptional(),
        'filter[fqdn]': z
          .string()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        'filter[port]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5060] })
          .exactOptional(),
        'filter[dns_record_type]': z
          .string()
          .meta({ examples: ['a'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fqdns', sValidator('json', CreateFqdnRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fqdns/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fqdns/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fqdns/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) })),
    sValidator('json', UpdateFqdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
