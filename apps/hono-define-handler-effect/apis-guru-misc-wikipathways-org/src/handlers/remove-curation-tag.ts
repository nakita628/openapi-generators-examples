import { Hono } from 'hono'
import { getRemoveCurationTagHandler } from '../routes'

export const removeCurationTagHandler = new Hono().get(
  '/removeCurationTag',
  getRemoveCurationTagHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
