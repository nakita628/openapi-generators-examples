import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ReplaceDocumentRequestSchema,
  ErrorResponseSchema,
  UpdateResponseSchema,
} from '../components'

export const tableHandler = new Hono().post(
  '/:table/_update/:id',
  describeRoute({
    summary: 'Partially replaces a document in a table',
    operationId: 'partial_replace',
    description:
      "Partially replaces a document with given id in a table\nResponds with an object of the following format: \n\n  ```\n  {'table':'products','updated':1}\n  ```\n",
    tags: ['Index'],
    externalDocs: {
      url: 'https://manual.manticoresearch.com/Updating_documents/REPLACE#JSON-REPLACE',
    },
    responses: {
      '200': {
        description: 'item updated',
        content: { 'application/json': { schema: resolver(UpdateResponseSchema) } },
      },
      default: {
        description: 'error',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
    },
  }),
  validator('param', z.object({ table: z.string(), id: z.coerce.bigint().pipe(z.uint64()) })),
  validator('json', ReplaceDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
