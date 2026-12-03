import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  InputCollectionModifySchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../components'

export const addToCollectionHandler = new Hono().post(
  '/AddToCollection',
  describeRoute({
    description: 'Add an item to a collection',
    operationId: 'AddToCollection',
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
    summary: 'Collections - Add to collection',
    tags: ['Collections'],
  }),
  validator('json', InputCollectionModifySchema),
  (c) => { throw new Error('Not implemented') },
)
