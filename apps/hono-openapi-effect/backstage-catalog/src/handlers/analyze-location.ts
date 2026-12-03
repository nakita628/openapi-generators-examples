import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AnalyzeLocationResponseSchema,
  LocationInputSchema,
  ErrorResponseResponse,
} from '../components'

export const analyzeLocationHandler = new Hono().post(
  '/analyze-location',
  describeRoute({
    operationId: 'AnalyzeLocation',
    tags: ['Locations'],
    description: 'Validate a given location.',
    responses: {
      '200': {
        description: 'Ok',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AnalyzeLocationResponseSchema)),
          },
        },
      },
      '400': ErrorResponseResponse,
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        catalogFileName: Schema.optionalKey(Schema.String),
        location: LocationInputSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
