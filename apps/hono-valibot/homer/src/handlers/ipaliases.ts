import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AliasStructSchema } from '../components'

export const ipaliasesHandler = new Hono()
  .get(
    '/ipaliases',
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
          'filter[alias]': v.string(),
          'filter[ip]': v.string(),
          'filter[capture_id]': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ipaliases', sValidator('json', AliasStructSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/ipaliases/:aliasId',
    sValidator('param', v.object({ aliasId: v.string() })),
    sValidator('json', AliasStructSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/ipaliases/:aliasId', sValidator('param', v.object({ aliasId: v.string() })), (c) => { throw new Error('Not implemented') })
