import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCollectionCountSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const countCollectionHandler = new Hono().post(
  '/CountCollection',
  describeRoute({
    description: 'Count a collection of items',
    operationId: 'CountCollection',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputNumberSchema)) },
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
    summary: 'Collections - Count collection',
    tags: ['Collections'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCollectionCountSchema)),
  (c) => { throw new Error('Not implemented') },
)
