import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiResponseListPublishedWrittenQuestionSchema,
  ApiResponseObjectSchema,
} from '../components'

export const earlyDayMotionHandler = new Hono().get(
  '/EarlyDayMotion/:id',
  describeRoute({
    description: 'Get a single Early Day Motion which has the ID specified.',
    operationId: 'PublishedEarlyDayMotion_Get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ApiResponseListPublishedWrittenQuestionSchema) },
          'text/json': { schema: resolver(ApiResponseListPublishedWrittenQuestionSchema) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(ApiResponseObjectSchema) },
          'text/json': { schema: resolver(ApiResponseObjectSchema) },
        },
        description: 'BadRequest',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(ApiResponseObjectSchema) },
          'text/json': { schema: resolver(ApiResponseObjectSchema) },
        },
        description: 'NotFound',
      },
    },
    summary: 'Returns a single Early Day Motion by ID',
    tags: ['Early Day Motions'],
  }),
  validator(
    'param',
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
