import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SurveyResponseSchema } from '../components'

export const surveyDefinitionsHandler = new Hono().get(
  '/survey-definitions/:SurveyId',
  describeRoute({
    description: 'Gets a single Qualtrics survey speficied by its ID',
    operationId: 'GetSurvey',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SurveyResponseSchema)) },
        },
        description: 'Survey data',
        headers: {},
      },
      default: { description: 'Operation Failed.' },
    },
    summary: 'Get survey',
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ SurveyId: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
