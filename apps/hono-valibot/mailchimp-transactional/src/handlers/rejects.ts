import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  RejectsAddRequestSchema,
  RejectsAddSmsRequestSchema,
  RejectsDeleteRequestSchema,
  RejectsDeleteSmsRequestSchema,
  RejectsListRequestSchema,
  RejectsListSmsRequestSchema,
} from '../components'

export const rejectsHandler = new Hono()
  .post('/rejects/add', sValidator('json', RejectsAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/add-sms', sValidator('json', RejectsAddSmsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/list', sValidator('json', RejectsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/list-sms', sValidator('json', RejectsListSmsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/delete', sValidator('json', RejectsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/delete-sms', sValidator('json', RejectsDeleteSmsRequestSchema), (c) => { throw new Error('Not implemented') })
