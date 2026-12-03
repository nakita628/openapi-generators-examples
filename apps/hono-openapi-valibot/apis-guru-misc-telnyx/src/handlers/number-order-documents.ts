import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ number_order_document_id: v.string() })),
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
    validator('param', v.object({ number_order_document_id: v.string() })),
    validator('json', UpdateNumberOrderDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
