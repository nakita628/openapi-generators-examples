import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InputDateTimeDifferenceSchema,
  OutputDateDifferenceSchema,
  OutputStringSchema,
} from '../components'

export const dateTimeDifferenceHandler = new Hono().post(
  '/DateTimeDifference',
  describeRoute({
    description: 'Calculate the difference between two dates',
    operationId: 'DateTimeDifference',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OutputDateDifferenceSchema)),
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
    summary: 'DateTime - DateTime difference',
    tags: ['DateTime'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputDateTimeDifferenceSchema)),
  (c) => { throw new Error('Not implemented') },
)
