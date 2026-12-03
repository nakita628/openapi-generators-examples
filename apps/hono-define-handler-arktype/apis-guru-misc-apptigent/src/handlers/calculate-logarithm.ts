import { Hono } from 'hono'
import { postCalculateLogarithmHandler } from '../routes'

export const calculateLogarithmHandler = new Hono().post(
  '/CalculateLogarithm',
  postCalculateLogarithmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
