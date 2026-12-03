import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VLMMonitorRequestSchema } from '../components'

export const vlmHandler = new Hono()
  .get('/vlm/monitor', (c) => { throw new Error('Not implemented') })
  .post('/vlm/monitor', tbValidator('json', VLMMonitorRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/vlm/monitor', (c) => { throw new Error('Not implemented') })
