import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputSplitStringSchema, OutputStringSchema, OutputStringArraySchema } from '../components'

export const splitStringHandler = new Hono().post(
  '/SplitString',
  describeRoute({
    description: 'Split a string based upon one or more characters',
    operationId: 'SplitString',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OutputStringArraySchema)),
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
    summary: 'Text - Split string',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputSplitStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
