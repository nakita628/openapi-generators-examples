import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MappingSchemaSchema } from '../components'

export const mappingsHandler = new Hono()
  .get(
    '/mappings',
    sValidator(
      'query',
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[profile]': v.string(),
          'filter[hepid]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'filter[hep_alias]': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/mappings', sValidator('json', MappingSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/mappings/:mappingId', sValidator('param', v.object({ mappingId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/mappings/:mappingId',
    sValidator('param', v.object({ mappingId: v.string() })),
    sValidator('json', MappingSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mappings/:mappingId',
    sValidator('param', v.object({ mappingId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/fields',
    sValidator(
      'query',
      v.object({
        hepid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        profile: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
