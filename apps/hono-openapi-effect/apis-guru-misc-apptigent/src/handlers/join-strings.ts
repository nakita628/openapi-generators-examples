import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputJoinStringsSchema, OutputStringSchema } from '../components'

export const joinStringsHandler = new Hono().post(
  '/JoinStrings',
  describeRoute({
    description: 'Join a collection of strings',
    operationId: 'JoinStrings',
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
    summary: 'Text - Join strings',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputJoinStringsSchema)),
  (c) => { throw new Error('Not implemented') },
)
