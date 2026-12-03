import { Hono } from 'hono'
import { postCalculateSquareRootHandler } from '../routes'

export const calculateSquareRootHandler = new Hono().post(
  '/CalculateSquareRoot',
  postCalculateSquareRootHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
