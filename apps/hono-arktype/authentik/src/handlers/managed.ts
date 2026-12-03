import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BlueprintInstanceRequestSchema,
  BlueprintUploadRequestSchema,
  PatchedBlueprintInstanceRequestSchema,
} from '../components'

export const managedHandler = new Hono()
  .get(
    '/managed/blueprints/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/managed/blueprints/', sValidator('json', BlueprintInstanceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/managed/blueprints/:instance_uuid/',
    sValidator('param', type({ instance_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/managed/blueprints/:instance_uuid/',
    sValidator('param', type({ instance_uuid: 'string.uuid' })),
    sValidator('json', BlueprintInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/managed/blueprints/:instance_uuid/',
    sValidator('param', type({ instance_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/managed/blueprints/:instance_uuid/',
    sValidator('param', type({ instance_uuid: 'string.uuid' })),
    sValidator('json', PatchedBlueprintInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/:instance_uuid/apply/',
    sValidator('param', type({ instance_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/:instance_uuid/used_by/',
    sValidator('param', type({ instance_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/managed/blueprints/available/', (c) => { throw new Error('Not implemented') })
  .post('/managed/blueprints/import/', sValidator('form', BlueprintUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/managed/blueprints/validate/',
    sValidator('form', BlueprintUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
