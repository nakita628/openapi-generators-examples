import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InputCollectionSearchSchema,
  OutputCollectionStringSchema,
  OutputStringSchema,
} from '../components'

export const collectionEndsWithStringHandler = new Hono().post(
  '/CollectionEndsWithString',
  describeRoute({
    description: 'Determine if any items in a collection end with a specific string',
    operationId: 'CollectionEndsWithString',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OutputCollectionStringSchema)),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Collections - Ends with string',
    tags: ['Collections'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCollectionSearchSchema)),
  (c) => { throw new Error('Not implemented') },
)
