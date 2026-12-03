import { Hono } from 'hono'
import { postRecommendationsHandler } from '../routes'

export const recommendationsHandler = new Hono().post(
  '/recommendations',
  postRecommendationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
