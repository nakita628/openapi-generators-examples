import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ number_order_document_id: 'string' })),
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
    validator('param', type({ number_order_document_id: 'string' })),
    validator('json', UpdateNumberOrderDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
