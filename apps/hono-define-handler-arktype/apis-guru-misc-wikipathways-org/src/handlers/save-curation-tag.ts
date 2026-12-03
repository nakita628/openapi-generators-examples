import { Hono } from 'hono'
import { getSaveCurationTagHandler } from '../routes'

export const saveCurationTagHandler = new Hono().get(
  '/saveCurationTag',
  getSaveCurationTagHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
