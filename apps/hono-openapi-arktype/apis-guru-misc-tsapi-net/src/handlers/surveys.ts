import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

export const surveysHandler = new Hono()
  .get(
    '/Surveys',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SurveyDetailSchema).array()) },
            'text/json': { schema: resolver(type(SurveyDetailSchema).array()) },
            'text/plain': { schema: resolver(type(SurveyDetailSchema).array()) },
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
            'application/json': { schema: resolver(type(InterviewSchema).array()) },
            'text/json': { schema: resolver(type(InterviewSchema).array()) },
            'text/plain': { schema: resolver(type(InterviewSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Fetches some interview records for a specific survey',
      tags: ['Surveys'],
    }),
    validator('param', type({ surveyId: 'string.uuid' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ surveyId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
