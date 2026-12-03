import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateDeviceRequestSchema } from '../components'

export const devicesHandler = new Hono()
  .get('/devices', (c) => { throw new Error('Not implemented') })
  .post('/devices', tbValidator('json', CreateDeviceRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/devices', (c) => { throw new Error('Not implemented') })
