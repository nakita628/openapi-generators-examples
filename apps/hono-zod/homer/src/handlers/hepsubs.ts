import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HepsubSchemaSchema } from '../components'

export const hepsubsHandler = new Hono()
  .get(
    '/hepsubs',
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
        'filter[profile]': z.string().exactOptional(),
        'filter[hepid]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[hep_alias]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/hepsubs', sValidator('json', HepsubSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/hepsubs/:hepsubId', sValidator('param', z.object({ hepsubId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/hepsubs/:hepsubId',
    sValidator('param', z.object({ hepsubId: z.string() })),
    sValidator('json', HepsubSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/hepsubs/:hepsubId', sValidator('param', z.object({ hepsubId: z.string() })), (c) => { throw new Error('Not implemented') })
