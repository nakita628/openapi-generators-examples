import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApisFilterSchema, ConnectorsFilterSchema, UnifiedApiIdSchema } from '../components'

export const connectorHandler = new Hono()
  .get(
    '/connector/apis',
    sValidator(
      'query',
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'filter?': ApisFilterSchema,
      }),
    ),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id',
    sValidator('param', type({ id: 'string', resource_id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id/coverage',
    sValidator('param', type({ id: 'string', resource_id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors',
    sValidator(
      'query',
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'filter?': ConnectorsFilterSchema,
      }),
    ),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/docs/:doc_id',
    sValidator('param', type({ id: 'string', doc_id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/resources/:resource_id',
    sValidator('param', type({ id: 'string', resource_id: 'string' })),
    sValidator('query', type({ 'unified_api?': UnifiedApiIdSchema })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
