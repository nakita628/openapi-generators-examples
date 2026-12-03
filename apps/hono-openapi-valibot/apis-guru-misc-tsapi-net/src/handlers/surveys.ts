import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

export const surveysHandler = new Hono()
  .get(
    '/Surveys',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(SurveyDetailSchema)) },
            'text/json': { schema: resolver(v.array(SurveyDetailSchema)) },
            'text/plain': { schema: resolver(v.array(SurveyDetailSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of available Surveys',
      tags: ['Surveys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Surveys/:surveyId/Interviews',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(InterviewSchema)) },
            'text/json': { schema: resolver(v.array(InterviewSchema)) },
            'text/plain': { schema: resolver(v.array(InterviewSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Fetches some interview records for a specific survey',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      v.object({
        surveyId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          maxLength: v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Surveys/:surveyId/Metadata',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SurveyMetadataSchema) },
            'text/json': { schema: resolver(SurveyMetadataSchema) },
            'text/plain': { schema: resolver(SurveyMetadataSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Fetches the metadata for a specific survey',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      v.object({
        surveyId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
