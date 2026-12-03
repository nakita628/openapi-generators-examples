import { Hono } from 'hono'
import { postCalculateCosineHandler } from '../routes'

export const calculateCosineHandler = new Hono().post(
  '/CalculateCosine',
  postCalculateCosineHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
