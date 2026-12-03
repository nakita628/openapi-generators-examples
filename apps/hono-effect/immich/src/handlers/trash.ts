import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BulkIdsDtoSchema } from '../components'

export const trashHandler = new Hono()
  .post('/trash/empty', (c) => { throw new Error('Not implemented') })
  .post('/trash/restore', (c) => { throw new Error('Not implemented') })
  .post(
    '/trash/restore/assets',
    sValidator('json', Schema.toStandardSchemaV1(BulkIdsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
