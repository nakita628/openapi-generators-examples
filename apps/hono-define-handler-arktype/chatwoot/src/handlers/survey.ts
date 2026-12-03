import { Hono } from 'hono'
import { getSurveyResponsesConversationUuidHandler } from '../routes'

export const surveyHandler = new Hono().get(
  '/survey/responses/:conversation_uuid',
  getSurveyResponsesConversationUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
