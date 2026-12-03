import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GlobalSettingUpsertSchema } from '../components'

export const advancedHandler = new Hono()
  .get(
    '/advanced',
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'filter[category]?': 'string',
        'filter[param]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/advanced', sValidator('json', GlobalSettingUpsertSchema), (c) => { throw new Error('Not implemented') })
  .get('/advanced/:guid', sValidator('param', type({ guid: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/advanced/:guid',
    sValidator('param', type({ guid: 'string' })),
    sValidator('json', GlobalSettingUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/advanced/:guid', sValidator('param', type({ guid: 'string' })), (c) => { throw new Error('Not implemented') })
