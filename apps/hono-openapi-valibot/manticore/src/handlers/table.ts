import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'param',
    v.object({
      table: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
    }),
  ),
  validator('json', ReplaceDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
