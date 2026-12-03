import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

export const surveysHandler = new Hono()
  .get(
    '/Surveys',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SurveyDetailSchema)) },
            'text/json': { schema: resolver(z.array(SurveyDetailSchema)) },
            'text/plain': { schema: resolver(z.array(SurveyDetailSchema)) },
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
            'application/json': { schema: resolver(z.array(InterviewSchema)) },
            'text/json': { schema: resolver(z.array(InterviewSchema)) },
            'text/plain': { schema: resolver(z.array(InterviewSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Fetches some interview records for a specific survey',
      tags: ['Surveys'],
    }),
    validator('param', z.object({ surveyId: z.uuid() })),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ surveyId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
