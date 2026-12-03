import { Hono } from 'hono'
import { postSerpHandler } from '../routes'

export const serpHandler = new Hono().post(
  '/serp',
  postSerpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
