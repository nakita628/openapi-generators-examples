import { Hono } from 'hono'
import { postCalculateMedianHandler } from '../routes'

export const calculateMedianHandler = new Hono().post(
  '/CalculateMedian',
  postCalculateMedianHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
