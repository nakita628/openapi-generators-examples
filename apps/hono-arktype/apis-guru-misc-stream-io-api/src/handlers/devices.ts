import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateDeviceRequestSchema } from '../components'

export const devicesHandler = new Hono()
  .get('/devices', (c) => { throw new Error('Not implemented') })
  .post('/devices', sValidator('json', CreateDeviceRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/devices', (c) => { throw new Error('Not implemented') })
