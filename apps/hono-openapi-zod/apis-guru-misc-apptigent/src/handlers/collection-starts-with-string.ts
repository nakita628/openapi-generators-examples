import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  InputCollectionSearchSchema,
  OutputCollectionStringSchema,
  OutputStringSchema,
} from '../components'

export const collectionStartsWithStringHandler = new Hono().post(
  '/CollectionStartsWithString',
  describeRoute({
    description: 'Determine if any items in a collection start with a specific string',
    operationId: 'CollectionStartsWithString',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputCollectionStringSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Collections - Starts with string',
    tags: ['Collections'],
  }),
  validator('json', InputCollectionSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
