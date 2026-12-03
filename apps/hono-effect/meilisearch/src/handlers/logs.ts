import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetLogsSchema, UpdateStderrLogsSchema } from '../components'

export const logsHandler = new Hono()
  .post(
    '/logs/stderr',
    sValidator('json', Schema.toStandardSchemaV1(UpdateStderrLogsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/logs/stream', sValidator('json', Schema.toStandardSchemaV1(GetLogsSchema)), (c) => { throw new Error('Not implemented') })
  .delete('/logs/stream', (c) => { throw new Error('Not implemented') })
