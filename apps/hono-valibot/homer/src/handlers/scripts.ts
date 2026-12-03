import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { HepScriptUpsertSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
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
          'filter[profile]': v.string(),
          'filter[type]': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scripts', sValidator('json', HepScriptUpsertSchema), (c) => { throw new Error('Not implemented') })
  .get('/scripts/:scriptId', sValidator('param', v.object({ scriptId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/scripts/:scriptId',
    sValidator('param', v.object({ scriptId: v.string() })),
    sValidator('json', HepScriptUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/scripts/:scriptId', sValidator('param', v.object({ scriptId: v.string() })), (c) => { throw new Error('Not implemented') })
