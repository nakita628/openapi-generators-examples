import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InputCollectionFilterSchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../components'

export const filterCollectionHandler = new Hono().post(
  '/FilterCollection',
  describeRoute({
    description: 'Filter a collection of strings by keyword',
    operationId: 'FilterCollection',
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
    summary: 'Collections - Filter collection',
    tags: ['Collections'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCollectionFilterSchema)),
  (c) => { throw new Error('Not implemented') },
)
