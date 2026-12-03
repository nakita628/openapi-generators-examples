import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCollectionConversionSchema, OutputStringSchema } from '../components'

export const collectionToJsonHandler = new Hono().post(
  '/CollectionToJSON',
  describeRoute({
    description: 'Convert a collection to a named JSON object',
    operationId: 'CollectionToJSON',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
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
    summary: 'Collections - Collection to JSON',
    tags: ['Collections'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCollectionConversionSchema)),
  (c) => { throw new Error('Not implemented') },
)
