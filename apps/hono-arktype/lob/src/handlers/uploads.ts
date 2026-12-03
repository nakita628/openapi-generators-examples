import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CmpIdSchema,
  UploadWritableSchema,
  UplIdSchema,
  UploadUpdatableSchema,
  ExIdSchema,
} from '../components'

export const uploadsHandler = new Hono()
  .get('/uploads', sValidator('query', type({ 'campaignId?': CmpIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/uploads', sValidator('json', UploadWritableSchema), (c) => { throw new Error('Not implemented') })
  .get('/uploads/:upl_id', sValidator('param', type({ upl_id: UplIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/uploads/:upl_id', sValidator('param', type({ upl_id: UplIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/uploads/:upl_id',
    sValidator('param', type({ upl_id: UplIdSchema })),
    sValidator('json', UploadUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/file',
    sValidator('param', type({ upl_id: UplIdSchema })),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/exports',
    sValidator('param', type({ upl_id: UplIdSchema })),
    sValidator('json', type({ 'type?': "'all' | 'failures' | 'successes'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/report',
    sValidator('param', type({ upl_id: UplIdSchema })),
    sValidator(
      'query',
      type({
        'status?': "'Validated' | 'Failed' | 'Processing'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/exports/:ex_id',
    sValidator('param', type({ upl_id: UplIdSchema, ex_id: ExIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
