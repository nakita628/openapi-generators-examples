import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const surveyDefinitionsHandler = new Hono().get(
  '/survey-definitions/:SurveyId',
  sValidator('param', type({ SurveyId: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
