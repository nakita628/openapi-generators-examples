import { Hono } from 'hono'
import { postCalculateSineHandler } from '../routes'

export const calculateSineHandler = new Hono().post(
  '/CalculateSine',
  postCalculateSineHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
