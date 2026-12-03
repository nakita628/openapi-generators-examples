import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deployHandler = new Hono()
  .get(
    '/deploy/environments',
    sValidator(
      'query',
      type({
        'org-id': 'string.uuid',
        'page-size': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/environments/:environment_id',
    sValidator('param', type({ environment_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components',
    sValidator(
      'query',
      type({
        'org-id': 'string.uuid',
        'project-id?': 'string.uuid',
        'page-size': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id',
    sValidator('param', type({ component_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id/versions',
    sValidator('param', type({ component_id: 'string' })),
    sValidator('query', type({ 'environment-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
