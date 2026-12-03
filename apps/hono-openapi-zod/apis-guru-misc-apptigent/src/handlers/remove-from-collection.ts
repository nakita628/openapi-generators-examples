import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  InputCollectionModifySchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../components'

export const removeFromCollectionHandler = new Hono().post(
  '/RemoveFromCollection',
  describeRoute({
    description: 'Remove an item from a collection',
    operationId: 'RemoveFromCollection',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputCollectionResultSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Collections - Remove from collection',
    tags: ['Collections'],
  }),
  validator('json', InputCollectionModifySchema),
  (c) => { throw new Error('Not implemented') },
)
