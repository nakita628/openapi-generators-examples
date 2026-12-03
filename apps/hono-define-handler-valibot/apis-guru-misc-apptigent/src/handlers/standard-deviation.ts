import { Hono } from 'hono'
import { postStandardDeviationHandler } from '../routes'

export const standardDeviationHandler = new Hono().post(
  '/StandardDeviation',
  postStandardDeviationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
