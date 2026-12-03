import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(AnalyzeLocationResponseSchema) } },
      },
      '400': ErrorResponseResponse,
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'json',
    v.object({ catalogFileName: v.optional(v.string()), location: LocationInputSchema }),
  ),
  (c) => { throw new Error('Not implemented') },
)
