import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiResponseListPublishedWrittenQuestionSchema,
  ApiResponseObjectSchema,
} from '../components'

export const oralquestiontimesHandler = new Hono().get(
  '/oralquestiontimes/list',
  describeRoute({
    description: 'A list of oral question times meeting the specified criteria.',
    operationId: 'PublishedOralQuestionTime_Get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ApiResponseListPublishedWrittenQuestionSchema) },
          'application/xml': { schema: resolver(ApiResponseListPublishedWrittenQuestionSchema) },
          'text/json': { schema: resolver(ApiResponseListPublishedWrittenQuestionSchema) },
          'text/xml': { schema: resolver(ApiResponseListPublishedWrittenQuestionSchema) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(ApiResponseObjectSchema) },
          'application/xml': { schema: resolver(ApiResponseObjectSchema) },
          'text/json': { schema: resolver(ApiResponseObjectSchema) },
          'text/xml': { schema: resolver(ApiResponseObjectSchema) },
        },
        description: 'BadRequest',
      },
    },
    summary: 'Returns a list of oral question times',
    tags: ['Oral Question Times'],
  }),
  validator(
    'query',
    z.object({
      'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.deadlineDateStart': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.deadlineDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.oralQuestionTimeId': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'parameters.answeringBodyIds': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      'parameters.skip': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'parameters.take': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
