import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VLMMonitorRequestSchema } from '../components'

export const vlmHandler = new Hono()
  .get('/vlm/monitor', (c) => { throw new Error('Not implemented') })
  .post(
    '/vlm/monitor',
    sValidator('json', Schema.toStandardSchemaV1(VLMMonitorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/vlm/monitor', (c) => { throw new Error('Not implemented') })
