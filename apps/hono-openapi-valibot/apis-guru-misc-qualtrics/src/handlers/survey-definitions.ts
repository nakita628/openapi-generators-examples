import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ SurveyId: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
