import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  InputCollectionSearchNumericSchema,
  OutputCollectionNumberSchema,
  OutputStringSchema,
} from '../components'

export const collectionContainsNumberHandler = new Hono().post(
  '/CollectionContainsNumber',
  describeRoute({
    description: 'Determine if a collection contains a specific number',
    operationId: 'CollectionContainsNumber',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputCollectionNumberSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Collections - Contains number',
    tags: ['Collections'],
  }),
  validator('json', InputCollectionSearchNumericSchema),
  (c) => { throw new Error('Not implemented') },
)
