import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCollectionCountSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const countCollectionHandler = new Hono().post(
  '/CountCollection',
  describeRoute({
    description: 'Count a collection of items',
    operationId: 'CountCollection',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputNumberSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Collections - Count collection',
    tags: ['Collections'],
  }),
  validator('json', InputCollectionCountSchema),
  (c) => { throw new Error('Not implemented') },
)
