import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const surveyDefinitionsHandler = new Hono().get(
  '/survey-definitions/:SurveyId',
  tbValidator('param', Type.Object({ SurveyId: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
