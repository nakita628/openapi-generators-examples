import { Hono } from 'hono'
import { putStopTestIdHandler } from '../routes'

export const stopHandler = new Hono().put(
  '/stop/:test_id',
  putStopTestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
