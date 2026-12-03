import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GlobalSettingUpsertSchema } from '../components'

export const advancedHandler = new Hono()
  .get(
    '/advanced',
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
          'filter[category]': v.string(),
          'filter[param]': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/advanced', sValidator('json', GlobalSettingUpsertSchema), (c) => { throw new Error('Not implemented') })
  .get('/advanced/:guid', sValidator('param', v.object({ guid: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/advanced/:guid',
    sValidator('param', v.object({ guid: v.string() })),
    sValidator('json', GlobalSettingUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/advanced/:guid', sValidator('param', v.object({ guid: v.string() })), (c) => { throw new Error('Not implemented') })
