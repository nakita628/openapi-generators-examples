import { Hono } from 'hono'
import {
  getSurveysHandler,
  getSurveysSurveyIdInterviewsHandler,
  getSurveysSurveyIdMetadataHandler,
} from '../routes'

export const surveysHandler = new Hono()
  .get(
    '/Surveys',
    getSurveysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Surveys/:surveyId/Interviews',
    getSurveysSurveyIdInterviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Surveys/:surveyId/Metadata',
    getSurveysSurveyIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
