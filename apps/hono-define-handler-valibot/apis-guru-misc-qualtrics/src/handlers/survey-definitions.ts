import { Hono } from 'hono'
import { getSurveyDefinitionsSurveyIdHandler } from '../routes'

export const surveyDefinitionsHandler = new Hono().get(
  '/survey-definitions/:SurveyId',
  getSurveyDefinitionsSurveyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
