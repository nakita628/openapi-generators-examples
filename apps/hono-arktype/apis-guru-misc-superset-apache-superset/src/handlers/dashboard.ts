import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DashboardRestApiPostSchema, DashboardRestApiPutSchema } from '../components'

export const dashboardHandler = new Hono()
  .get('/dashboard/', (c) => { throw new Error('Not implemented') })
  .post('/dashboard/', sValidator('json', DashboardRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dashboard/', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/_info', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/export/', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/favorite_status/', (c) => { throw new Error('Not implemented') })
  .post(
    '/dashboard/import/',
    sValidator(
      'form',
      type({
        'formData?': type('File').describe('upload file (ZIP or JSON)'),
        'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('overwrite existing databases?'),
        'passwords?': type('string').describe('JSON map of passwords for each file'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/related/:column_name',
    sValidator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/dashboard/:id_or_slug', sValidator('param', type({ id_or_slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/dashboard/:id_or_slug/charts',
    sValidator('param', type({ id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug/datasets',
    sValidator('param', type({ id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboard/:pk',
    sValidator(
      'param',
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', DashboardRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboard/:pk',
    sValidator(
      'param',
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:pk/thumbnail/:digest/',
    sValidator(
      'param',
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        digest: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
