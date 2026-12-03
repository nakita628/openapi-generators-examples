import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DebugReplayStartBodySchema, DebugReplayStartFromExportBodySchema } from '../components'

export const debugReplayHandler = new Hono()
  .post('/debug_replay/start', tbValidator('json', DebugReplayStartBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/debug_replay/start_from_export',
    tbValidator('json', DebugReplayStartFromExportBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/debug_replay/status', (c) => { throw new Error('Not implemented') })
  .post('/debug_replay/stop', (c) => { throw new Error('Not implemented') })
