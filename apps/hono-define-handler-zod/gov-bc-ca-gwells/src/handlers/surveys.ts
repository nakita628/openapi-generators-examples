import { Hono } from 'hono'
import { getSurveysIndexHandler } from '../routes'

export const surveysHandler = new Hono().get(
  '/surveys/',
  getSurveysIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
