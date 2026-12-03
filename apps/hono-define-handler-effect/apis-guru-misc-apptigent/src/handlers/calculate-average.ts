import { Hono } from 'hono'
import { postCalculateAverageHandler } from '../routes'

export const calculateAverageHandler = new Hono().post(
  '/CalculateAverage',
  postCalculateAverageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
