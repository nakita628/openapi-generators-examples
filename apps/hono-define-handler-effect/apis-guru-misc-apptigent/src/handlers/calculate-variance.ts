import { Hono } from 'hono'
import { postCalculateVarianceHandler } from '../routes'

export const calculateVarianceHandler = new Hono().post(
  '/CalculateVariance',
  postCalculateVarianceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
