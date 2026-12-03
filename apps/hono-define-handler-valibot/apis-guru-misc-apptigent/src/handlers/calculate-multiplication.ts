import { Hono } from 'hono'
import { postCalculateMultiplicationHandler } from '../routes'

export const calculateMultiplicationHandler = new Hono().post(
  '/CalculateMultiplication',
  postCalculateMultiplicationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
