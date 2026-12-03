import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
