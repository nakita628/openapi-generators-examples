import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { HepsubSchemaSchema } from '../components'

export const hepsubsHandler = new Hono()
  .get(
    '/hepsubs',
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
  .post('/hepsubs', sValidator('json', HepsubSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/hepsubs/:hepsubId', sValidator('param', v.object({ hepsubId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/hepsubs/:hepsubId',
    sValidator('param', v.object({ hepsubId: v.string() })),
    sValidator('json', HepsubSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/hepsubs/:hepsubId', sValidator('param', v.object({ hepsubId: v.string() })), (c) => { throw new Error('Not implemented') })
