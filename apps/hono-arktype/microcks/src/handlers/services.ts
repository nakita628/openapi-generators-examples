import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OperationOverrideDTOSchema, MetadataSchema } from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'messages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/services/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/services/:id/operation',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ operationName: 'string' })),
    sValidator('json', OperationOverrideDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/metadata',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/labels', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/search',
    sValidator('query', type({ queryMap: type({ '[string]': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
