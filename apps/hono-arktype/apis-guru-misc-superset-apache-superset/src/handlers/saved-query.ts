import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SavedQueryRestApiPostSchema, SavedQueryRestApiPutSchema } from '../components'

export const savedQueryHandler = new Hono()
  .get('/saved_query/', (c) => { throw new Error('Not implemented') })
  .post('/saved_query/', sValidator('json', SavedQueryRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/saved_query/', (c) => { throw new Error('Not implemented') })
  .get('/saved_query/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/saved_query/distinct/:column_name',
    sValidator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/saved_query/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/saved_query/import/',
    sValidator(
      'form',
      type({
        'formData?': type('File').describe('upload file (ZIP)'),
        'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('overwrite existing saved queries?'),
        'passwords?': type('string').describe('JSON map of passwords for each file'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/related/:column_name',
    sValidator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/:pk',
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
  .put(
    '/saved_query/:pk',
    sValidator(
      'param',
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SavedQueryRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_query/:pk',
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
