import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  InputCollectionSplitSchema,
  OutputMultiCollectionSchema,
  OutputStringSchema,
} from '../components'

export const splitCollectionHandler = new Hono().post(
  '/SplitCollection',
  describeRoute({
    description: 'Split a collection of items by matching value or index',
    operationId: 'SplitCollection',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputMultiCollectionSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Collections - Split collection',
    tags: ['Collections'],
  }),
  validator('json', InputCollectionSplitSchema),
  (c) => { throw new Error('Not implemented') },
)
