import { Hono } from 'hono'
import { postCalculateMinMaxHandler } from '../routes'

export const calculateMinMaxHandler = new Hono().post(
  '/CalculateMinMax',
  postCalculateMinMaxHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
