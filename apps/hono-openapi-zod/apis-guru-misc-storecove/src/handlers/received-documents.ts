import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorModelSchema,
  ReceivedDocumentSchema,
  ReceivedDocumentCreateSchema,
} from '../components'

export const receivedDocumentsHandler = new Hono()
  .post(
    '/received_documents',
    describeRoute({
      description: 'Create a new received document.',
      operationId: 'create_received_document',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReceivedDocumentSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '422': {
          content: { 'application/json': { schema: resolver(z.array(ErrorModelSchema)) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Create a new received document',
      tags: ['ReceivedDocuments'],
    }),
    validator('json', ReceivedDocumentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/received_documents/:guid/:format',
    describeRoute({
      description: 'EXPERIMENTAL: use only for orders. Get a new ReceivedDocument.',
      operationId: 'get_received_document',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReceivedDocumentSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get a new ReceivedDocument',
      tags: ['ReceivedDocuments'],
    }),
    validator('param', z.object({ guid: z.uuid(), format: z.string() })),
    validator('query', z.object({ syntax: z.enum(['json', 'original']).default('json') })),
    (c) => { throw new Error('Not implemented') },
  )
