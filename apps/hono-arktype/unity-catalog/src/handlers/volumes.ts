import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateVolumeRequestContentSchema, UpdateVolumeRequestContentSchema } from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    sValidator(
      'query',
      type({
        catalog_name: 'string',
        schema_name: 'string',
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 10000',
          ),
        'page_token?': 'string',
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/volumes', sValidator('json', CreateVolumeRequestContentSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/volumes/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/volumes/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/volumes/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', UpdateVolumeRequestContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
