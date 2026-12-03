import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateNumberOrderDocumentRequestSchema,
  UpdateNumberOrderDocumentRequestSchema,
} from '../components'

export const numberOrderDocumentsHandler = new Hono()
  .get(
    '/number_order_documents',
    sValidator(
      'query',
      type({
        'filter[requirement_id]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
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
    '/number_order_documents',
    sValidator('json', CreateNumberOrderDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_order_documents/:number_order_document_id',
    sValidator('param', type({ number_order_document_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_order_documents/:number_order_document_id',
    sValidator('param', type({ number_order_document_id: 'string' })),
    sValidator('json', UpdateNumberOrderDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
