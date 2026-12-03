import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InputCollectionReplaceSchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../components'

export const replaceValuesInCollectionHandler = new Hono().post(
  '/ReplaceValuesInCollection',
  describeRoute({
    description: 'Replace whole or partial strings in a collection',
    operationId: 'ReplaceValuesInCollection',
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
    summary: 'Collections - Replace values in collection',
    tags: ['Collections'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCollectionReplaceSchema)),
  (c) => { throw new Error('Not implemented') },
)
