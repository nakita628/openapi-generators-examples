import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  InputCollectionSortSchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../components'

export const sortCollectionHandler = new Hono().post(
  '/SortCollection',
  describeRoute({
    description: 'Sort a collection of strings',
    operationId: 'SortCollection',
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
    summary: 'Collections - Sort collection',
    tags: ['Collections'],
  }),
  validator('json', InputCollectionSortSchema),
  (c) => { throw new Error('Not implemented') },
)
