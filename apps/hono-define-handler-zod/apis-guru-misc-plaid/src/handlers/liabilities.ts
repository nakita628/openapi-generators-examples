import { Hono } from 'hono'
import { postLiabilitiesGetHandler } from '../routes'

export const liabilitiesHandler = new Hono().post(
  '/liabilities/get',
  postLiabilitiesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
