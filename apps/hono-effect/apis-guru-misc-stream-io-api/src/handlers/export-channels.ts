import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ExportChannelsRequestSchema } from '../components'

export const exportChannelsHandler = new Hono()
  .post(
    '/export_channels',
    sValidator('json', Schema.toStandardSchemaV1(ExportChannelsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export_channels/:id', (c) => { throw new Error('Not implemented') })
