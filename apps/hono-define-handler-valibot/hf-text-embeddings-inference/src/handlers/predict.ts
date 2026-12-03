import { Hono } from 'hono'
import { postPredictHandler } from '../routes'

export const predictHandler = new Hono().post(
  '/predict',
  postPredictHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
