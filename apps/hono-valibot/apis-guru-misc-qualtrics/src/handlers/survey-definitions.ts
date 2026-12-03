import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const surveyDefinitionsHandler = new Hono().get(
  '/survey-definitions/:SurveyId',
  sValidator('param', v.object({ SurveyId: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
