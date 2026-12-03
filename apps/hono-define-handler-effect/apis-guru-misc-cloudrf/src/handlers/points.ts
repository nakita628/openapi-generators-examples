import { Hono } from 'hono'
import { postPointsHandler } from '../routes'

export const pointsHandler = new Hono().post(
  '/points',
  postPointsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
