import { Hono } from 'hono'
import { postRecommendationsHandler } from '../routes'

export const recommendationsHandler = new Hono().post(
  '/recommendations',
  postRecommendationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
