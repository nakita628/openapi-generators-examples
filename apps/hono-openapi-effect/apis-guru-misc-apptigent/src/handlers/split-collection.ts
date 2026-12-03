import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OutputMultiCollectionSchema)),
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
    summary: 'Collections - Split collection',
    tags: ['Collections'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCollectionSplitSchema)),
  (c) => { throw new Error('Not implemented') },
)
