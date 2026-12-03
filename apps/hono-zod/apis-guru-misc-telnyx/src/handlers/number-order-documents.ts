import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateNumberOrderDocumentRequestSchema,
  UpdateNumberOrderDocumentRequestSchema,
} from '../components'

export const numberOrderDocumentsHandler = new Hono()
  .get(
    '/number_order_documents',
    sValidator(
      'query',
      z.object({
        'filter[requirement_id]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
    sValidator('param', z.object({ number_order_document_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_order_documents/:number_order_document_id',
    sValidator('param', z.object({ number_order_document_id: z.string() })),
    sValidator('json', UpdateNumberOrderDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
