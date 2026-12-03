import { Hono } from 'hono'
import { postCreateTestCardRangesHandler } from '../routes'

export const createTestCardRangesHandler = new Hono().post(
  '/createTestCardRanges',
  postCreateTestCardRangesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
