import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OutputCollectionResultSchema)),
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
    summary: 'Collections - Add to collection',
    tags: ['Collections'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCollectionModifySchema)),
  (c) => { throw new Error('Not implemented') },
)
