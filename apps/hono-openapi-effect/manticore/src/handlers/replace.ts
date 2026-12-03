import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InsertDocumentRequestSchema,
  SuccessResponseSchema,
  ErrorResponseSchema,
} from '../components'

export const replaceHandler = new Hono().post(
  '/replace',
  describeRoute({
    summary: 'Replace new document in a table',
    operationId: 'replace',
    description:
      "Replace an existing document. Input has same format as `insert` operation.\nResponds with an object in format:\n\n  ```\n  {'table':'products','id':1,'created':false,'result':'updated','status':200}\n  ```\n",
    tags: ['Index'],
    externalDocs: {
      url: 'https://manual.manticoresearch.com/Adding_documents_to_a_table/Adding_documents_to_a_real-time_table#Adding-documents-to-a-real-time-table',
    },
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
          },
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
  validator('json', Schema.toStandardSchemaV1(InsertDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
