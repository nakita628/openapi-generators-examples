import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BulkIdsDtoSchema } from '../components'

export const trashHandler = new Hono()
  .post('/trash/empty', (c) => { throw new Error('Not implemented') })
  .post('/trash/restore', (c) => { throw new Error('Not implemented') })
  .post('/trash/restore/assets', tbValidator('json', BulkIdsDtoSchema), (c) => { throw new Error('Not implemented') })
