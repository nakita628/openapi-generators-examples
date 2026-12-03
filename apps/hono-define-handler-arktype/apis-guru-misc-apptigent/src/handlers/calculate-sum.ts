import { Hono } from 'hono'
import { postCalculateSumHandler } from '../routes'

export const calculateSumHandler = new Hono().post(
  '/CalculateSum',
  postCalculateSumHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
