import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateImportRequestSchema } from '../components'

export const importsHandler = new Hono()
  .get('/imports', (c) => { throw new Error('Not implemented') })
  .post(
    '/imports',
    sValidator('json', Schema.toStandardSchemaV1(CreateImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/imports/:id', (c) => { throw new Error('Not implemented') })
