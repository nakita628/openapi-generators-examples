import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  DocGenBatchBaseSchema,
  DocGenBatchCreateRequestSchema,
} from '../components'

export const docgenBatchesHandler = new Hono().post(
  '/docgen_batches',
  describeRoute({
    operationId: 'post_docgen_batches_v2025.0',
    summary: 'Generate document using Box Doc Gen template',
    description: 'Generates a document using a Box Doc Gen template.',
    responses: {
      '202': {
        description: 'The created Batch ID.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DocGenBatchBaseSchema)),
          },
        },
      },
      '403': {
        description: 'The client does not have access rights to the content or resource requested.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '413': {
        description: 'The request payload exceeds the maximum allowed size.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '429': {
        description: 'The user has sent too many requests in a given amount of time.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected condition was encountered on the server.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Box Doc Gen'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  ),
  validator('json', Schema.toStandardSchemaV1(DocGenBatchCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
