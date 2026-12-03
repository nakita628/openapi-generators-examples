import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetLogsSchema, UpdateStderrLogsSchema } from '../components'

export const logsHandler = new Hono()
  .post('/logs/stderr', tbValidator('json', UpdateStderrLogsSchema), (c) => { throw new Error('Not implemented') })
  .post('/logs/stream', tbValidator('json', GetLogsSchema), (c) => { throw new Error('Not implemented') })
  .delete('/logs/stream', (c) => { throw new Error('Not implemented') })
