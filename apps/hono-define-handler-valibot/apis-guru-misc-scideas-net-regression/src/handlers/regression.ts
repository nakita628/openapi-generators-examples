import { Hono } from 'hono'
import { postRegressionApiHandler } from '../routes'

export const regressionHandler = new Hono().post(
  '/regression/api',
  postRegressionApiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
