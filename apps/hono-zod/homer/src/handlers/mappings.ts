import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MappingSchemaSchema } from '../components'

export const mappingsHandler = new Hono()
  .get(
    '/mappings',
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
  .post('/mappings', sValidator('json', MappingSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/mappings/:mappingId', sValidator('param', z.object({ mappingId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/mappings/:mappingId',
    sValidator('param', z.object({ mappingId: z.string() })),
    sValidator('json', MappingSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mappings/:mappingId',
    sValidator('param', z.object({ mappingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/fields',
    sValidator(
      'query',
      z.object({
        hepid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        profile: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
