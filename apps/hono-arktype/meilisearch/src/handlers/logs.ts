import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetLogsSchema, UpdateStderrLogsSchema } from '../components'

export const logsHandler = new Hono()
  .post('/logs/stderr', sValidator('json', UpdateStderrLogsSchema), (c) => { throw new Error('Not implemented') })
  .post('/logs/stream', sValidator('json', GetLogsSchema), (c) => { throw new Error('Not implemented') })
  .delete('/logs/stream', (c) => { throw new Error('Not implemented') })
