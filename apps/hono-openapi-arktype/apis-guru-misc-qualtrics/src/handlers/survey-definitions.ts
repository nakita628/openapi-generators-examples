import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SurveyResponseSchema } from '../components'

export const surveyDefinitionsHandler = new Hono().get(
  '/survey-definitions/:SurveyId',
  describeRoute({
    description: 'Gets a single Qualtrics survey speficied by its ID',
    operationId: 'GetSurvey',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SurveyResponseSchema) } },
        description: 'Survey data',
        headers: {},
      },
      default: { description: 'Operation Failed.' },
    },
    summary: 'Get survey',
  }),
  validator('param', type({ SurveyId: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
