import { Hono } from 'hono'
import { getConstantsResourceHandler } from '../routes'

export const constantsHandler = new Hono().get(
  '/constants/:resource',
  getConstantsResourceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
