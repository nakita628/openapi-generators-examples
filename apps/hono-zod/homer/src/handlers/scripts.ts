import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HepScriptUpsertSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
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
        'filter[profile]': z.string().exactOptional(),
        'filter[type]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scripts', sValidator('json', HepScriptUpsertSchema), (c) => { throw new Error('Not implemented') })
  .get('/scripts/:scriptId', sValidator('param', z.object({ scriptId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/scripts/:scriptId',
    sValidator('param', z.object({ scriptId: z.string() })),
    sValidator('json', HepScriptUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/scripts/:scriptId', sValidator('param', z.object({ scriptId: z.string() })), (c) => { throw new Error('Not implemented') })
