import { Hono } from 'hono'
import { postCalculateSubtractionHandler } from '../routes'

export const calculateSubtractionHandler = new Hono().post(
  '/CalculateSubtraction',
  postCalculateSubtractionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
