import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AdminConfigDtoSchema } from '../components'

export const systemConfigHandler = new Hono()
  .get('/system-config', (c) => { throw new Error('Not implemented') })
  .put('/system-config', tbValidator('json', AdminConfigDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/system-config/defaults', (c) => { throw new Error('Not implemented') })
  .get('/system-config/storage-template-options', (c) => { throw new Error('Not implemented') })
