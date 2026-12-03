import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(DocGenBatchBaseSchema) } },
      },
      '403': {
        description: 'The client does not have access rights to the content or resource requested.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '413': {
        description: 'The request payload exceeds the maximum allowed size.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '429': {
        description: 'The user has sent too many requests in a given amount of time.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      default: {
        description: 'An unexpected condition was encountered on the server.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Box Doc Gen'],
  }),
  validator('header', v.object({ 'box-version': v.literal('2025.0') })),
  validator('json', DocGenBatchCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
