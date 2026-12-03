import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const surveyDefinitionsHandler = new Hono().get(
  '/survey-definitions/:SurveyId',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ SurveyId: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
