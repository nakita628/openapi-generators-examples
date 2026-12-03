import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DebugReplayStartBodySchema, DebugReplayStartFromExportBodySchema } from '../components'

export const debugReplayHandler = new Hono()
  .post('/debug_replay/start', sValidator('json', DebugReplayStartBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/debug_replay/start_from_export',
    sValidator('json', DebugReplayStartFromExportBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/debug_replay/status', (c) => { throw new Error('Not implemented') })
  .post('/debug_replay/stop', (c) => { throw new Error('Not implemented') })
