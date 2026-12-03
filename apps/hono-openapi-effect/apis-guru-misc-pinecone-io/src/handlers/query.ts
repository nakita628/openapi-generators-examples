import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { QueryRequestSchema, QueryResponseSchema } from '../components'

export const queryHandler = new Hono().post(
  '/query',
  describeRoute({
    description:
      'The `Query` operation searches a namespace, using a query vector. It retrieves the ids of the most similar items in a namespace, along with their similarity scores.',
    operationId: 'Query',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(QueryResponseSchema)) },
        },
        description: 'A successful response',
      },
    },
    summary: 'Query',
    tags: ['Vector Operations'],
  }),
  validator('json', Schema.toStandardSchemaV1(QueryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
