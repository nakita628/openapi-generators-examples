import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AliasStructSchema } from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    sValidator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[alias]': z.string().exactOptional(),
        'filter[ip]': z.string().exactOptional(),
        'filter[capture_id]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/aliases', sValidator('json', AliasStructSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/aliases/:aliasId',
    sValidator('param', z.object({ aliasId: z.string() })),
    sValidator('json', AliasStructSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/aliases/:aliasId', sValidator('param', z.object({ aliasId: z.string() })), (c) => { throw new Error('Not implemented') })
