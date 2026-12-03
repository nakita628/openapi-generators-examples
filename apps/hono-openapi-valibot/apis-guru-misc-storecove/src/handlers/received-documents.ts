import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(ErrorModelSchema)) } },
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
    validator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.string(),
      }),
    ),
    validator('query', v.object({ syntax: v.optional(v.picklist(['json', 'original']), 'json') })),
    (c) => { throw new Error('Not implemented') },
  )
