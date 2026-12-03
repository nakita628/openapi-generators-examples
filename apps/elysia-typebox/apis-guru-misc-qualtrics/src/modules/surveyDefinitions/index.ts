import { Elysia, t } from 'elysia'
import { SurveyResponseSchema } from '../../components/schemas'
import { SurveyDefinitionsModel } from './model'

export const surveyDefinitions = new Elysia()
  .model({ SurveyResponse: SurveyResponseSchema })
  .get('/survey-definitions/:SurveyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SurveyDefinitionsModel.GetSurveyParams,
    response: { 200: 'SurveyResponse', default: t.Void() },
    detail: {
      tags: [],
      summary: 'Get survey',
      description: 'Gets a single Qualtrics survey speficied by its ID',
      operationId: 'GetSurvey',
    },
  })
