import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GlobalSettingUpsertSchema } from '../components'

export const advancedHandler = new Hono()
  .get(
    '/advanced',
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
        'filter[category]': z.string().exactOptional(),
        'filter[param]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/advanced', sValidator('json', GlobalSettingUpsertSchema), (c) => { throw new Error('Not implemented') })
  .get('/advanced/:guid', sValidator('param', z.object({ guid: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/advanced/:guid',
    sValidator('param', z.object({ guid: z.string() })),
    sValidator('json', GlobalSettingUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/advanced/:guid', sValidator('param', z.object({ guid: z.string() })), (c) => { throw new Error('Not implemented') })
