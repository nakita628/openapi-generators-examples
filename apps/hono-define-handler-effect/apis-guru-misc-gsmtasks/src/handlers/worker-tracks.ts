import { Hono } from 'hono'
import { getWorkerTracksIndexHandler } from '../routes'

export const workerTracksHandler = new Hono().get(
  '/worker_tracks/',
  getWorkerTracksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
