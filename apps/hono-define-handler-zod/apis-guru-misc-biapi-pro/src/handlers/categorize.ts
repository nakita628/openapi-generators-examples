import { Hono } from 'hono'
import { postCategorizeHandler } from '../routes'

export const categorizeHandler = new Hono().post(
  '/categorize',
  postCategorizeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
