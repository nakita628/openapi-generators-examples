import { Hono } from 'hono'
import { postForcemergeHandler } from '../routes'

export const forcemergeHandler = new Hono().post(
  '/_forcemerge',
  postForcemergeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
