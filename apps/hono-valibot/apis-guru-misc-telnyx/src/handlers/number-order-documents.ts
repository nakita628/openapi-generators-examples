import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateNumberOrderDocumentRequestSchema,
  UpdateNumberOrderDocumentRequestSchema,
} from '../components'

export const numberOrderDocumentsHandler = new Hono()
  .get(
    '/number_order_documents',
    sValidator(
      'query',
      v.object({
        'filter[requirement_id]': v.optional(v.string()),
        'filter[created_at][gt]': v.optional(v.string()),
        'filter[created_at][lt]': v.optional(v.string()),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
    sValidator('param', v.object({ number_order_document_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_order_documents/:number_order_document_id',
    sValidator('param', v.object({ number_order_document_id: v.string() })),
    sValidator('json', UpdateNumberOrderDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
