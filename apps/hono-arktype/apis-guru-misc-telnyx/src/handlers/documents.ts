import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateDocServiceDocumentRequestSchema,
  CreateMultiPartDocServiceDocumentRequestSchema,
  DocServiceDocumentSchema,
} from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents',
    sValidator('json', CreateDocServiceDocumentRequestSchema),
    sValidator('form', CreateMultiPartDocServiceDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/documents/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/documents/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/documents/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', DocServiceDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/documents/:id/download', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
