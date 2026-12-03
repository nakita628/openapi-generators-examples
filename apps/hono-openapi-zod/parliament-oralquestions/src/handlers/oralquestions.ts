import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiResponseListPublishedWrittenQuestionSchema,
  ApiResponseObjectSchema,
} from '../components'

export const oralquestionsHandler = new Hono().get(
  '/oralquestions/list',
  describeRoute({
    description: 'A list of oral questions meeting the specified criteria.',
    operationId: 'PublishedOralQuestion_Get',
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
    summary: 'Returns a list of oral questions',
    tags: ['Oral Questions'],
  }),
  validator(
    'query',
    z.object({
      'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.questionType': z.enum(['Substantive', 'Topical']).exactOptional(),
      'parameters.oralQuestionTimeId': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'parameters.askingMemberIds': z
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
      'parameters.uINs': z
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
