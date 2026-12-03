import { Hono } from 'hono'
import { postPersonalizedOffersHandler } from '../routes'

export const personalizedOffersHandler = new Hono().post(
  '/personalized_offers',
  postPersonalizedOffersHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
