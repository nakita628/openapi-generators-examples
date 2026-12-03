import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UpdateResponseSchema)) },
        },
      },
      default: {
        description: 'error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        table: Schema.String,
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ReplaceDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
