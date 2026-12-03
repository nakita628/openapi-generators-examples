import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ExportChannelsRequestSchema } from '../components'

export const exportChannelsHandler = new Hono()
  .post('/export_channels', tbValidator('json', ExportChannelsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/export_channels/:id', (c) => { throw new Error('Not implemented') })
