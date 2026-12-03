import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DebugReplayStartBodySchema, DebugReplayStartFromExportBodySchema } from '../components'

export const debugReplayHandler = new Hono()
  .post(
    '/debug_replay/start',
    sValidator('json', Schema.toStandardSchemaV1(DebugReplayStartBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debug_replay/start_from_export',
    sValidator('json', Schema.toStandardSchemaV1(DebugReplayStartFromExportBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/debug_replay/status', (c) => { throw new Error('Not implemented') })
  .post('/debug_replay/stop', (c) => { throw new Error('Not implemented') })
