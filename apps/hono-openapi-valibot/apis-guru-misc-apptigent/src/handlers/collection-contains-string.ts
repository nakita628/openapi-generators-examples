import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  InputCollectionSearchSchema,
  OutputCollectionStringSchema,
  OutputStringSchema,
} from '../components'

export const collectionContainsStringHandler = new Hono().post(
  '/CollectionContainsString',
  describeRoute({
    description: 'Determine if any items in a collection contain a specific string',
    operationId: 'CollectionContainsString',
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
    summary: 'Collections - Contains string',
    tags: ['Collections'],
  }),
  validator('json', InputCollectionSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
