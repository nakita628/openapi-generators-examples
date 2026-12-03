import { Hono } from 'hono'
import { getFfprobeHandler, getFfprobeSnapshotHandler } from '../routes'

export const ffprobeHandler = new Hono()
  .get(
    '/ffprobe',
    getFfprobeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ffprobe/snapshot',
    getFfprobeSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
