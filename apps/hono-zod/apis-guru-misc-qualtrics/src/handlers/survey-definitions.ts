import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const surveyDefinitionsHandler = new Hono().get(
  '/survey-definitions/:SurveyId',
  sValidator('param', z.object({ SurveyId: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
