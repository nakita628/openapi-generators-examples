import { Hono } from 'hono'
import { getSurveysScopeTypeHandler, postSurveysScopeTypeHandler } from '../routes'

export const surveysHandler = new Hono()
  .get(
    '/surveys/:scope/:type',
    getSurveysScopeTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/surveys/:scope/:type',
    postSurveysScopeTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
