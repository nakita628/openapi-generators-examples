import { Hono } from 'hono'
import {
  postDebugReplayStartHandler,
  postDebugReplayStartFromExportHandler,
  getDebugReplayStatusHandler,
  postDebugReplayStopHandler,
} from '../routes'

export const debugReplayHandler = new Hono()
  .post(
    '/debug_replay/start',
    postDebugReplayStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/debug_replay/start_from_export',
    postDebugReplayStartFromExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug_replay/status',
    getDebugReplayStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/debug_replay/stop',
    postDebugReplayStopHandler(async (c) => { throw new Error('Not implemented') }),
  )
