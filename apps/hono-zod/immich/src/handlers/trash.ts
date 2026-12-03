import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { BulkIdsDtoSchema } from '../components'

export const trashHandler = new Hono()
  .post('/trash/empty', (c) => { throw new Error('Not implemented') })
  .post('/trash/restore', (c) => { throw new Error('Not implemented') })
  .post('/trash/restore/assets', sValidator('json', BulkIdsDtoSchema), (c) => { throw new Error('Not implemented') })
