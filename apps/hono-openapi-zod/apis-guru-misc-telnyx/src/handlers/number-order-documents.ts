import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateNumberOrderDocumentRequestSchema,
  UpdateNumberOrderDocumentRequestSchema,
  GenericErrorResponseResponse,
  ListNumberOrderDocumentsResponseResponse,
  NumberOrderDocumentResponseResponse,
} from '../components'

export const numberOrderDocumentsHandler = new Hono()
  .get(
    '/number_order_documents',
    describeRoute({
      description: 'Gets a paginated list of number order documents.',
      operationId: 'listNumberOrderDocuments',
      responses: {
        '200': ListNumberOrderDocumentsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List number order documents',
      tags: ['Number Order Documents'],
    }),
    validator(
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
    describeRoute({
      description: 'Upload a phone number order document.',
      operationId: 'createNumberOrderDocument',
      responses: {
        '200': NumberOrderDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a number order document',
      tags: ['Number Order Documents'],
    }),
    validator('json', CreateNumberOrderDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_order_documents/:number_order_document_id',
    describeRoute({
      description: 'Gets a single number order document.',
      operationId: 'retrieveNumberOrderDocument',
      responses: {
        '200': NumberOrderDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a number order document',
      tags: ['Number Order Documents'],
    }),
    validator('param', z.object({ number_order_document_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_order_documents/:number_order_document_id',
    describeRoute({
      description: 'Updates a number order document.',
      operationId: 'updateNumberOrderDocument',
      responses: {
        '200': NumberOrderDocumentResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a number order document',
      tags: ['Number Order Documents'],
    }),
    validator('param', z.object({ number_order_document_id: z.string() })),
    validator('json', UpdateNumberOrderDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
