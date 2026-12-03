import { Hono } from 'hono'
import { getTestIdHandler, getTestIdZipHandler } from '../routes'

export const testIdHandler = new Hono()
  .get(
    '/:test_id',
    getTestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:test_id/zip',
    getTestIdZipHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
