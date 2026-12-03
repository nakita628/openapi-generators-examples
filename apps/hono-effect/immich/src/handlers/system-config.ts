import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AdminConfigDtoSchema } from '../components'

export const systemConfigHandler = new Hono()
  .get('/system-config', (c) => { throw new Error('Not implemented') })
  .put(
    '/system-config',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system-config/defaults', (c) => { throw new Error('Not implemented') })
  .get('/system-config/storage-template-options', (c) => { throw new Error('Not implemented') })
