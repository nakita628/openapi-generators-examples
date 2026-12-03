import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  RejectsAddRequestSchema,
  RejectsAddSmsRequestSchema,
  RejectsDeleteRequestSchema,
  RejectsDeleteSmsRequestSchema,
  RejectsListRequestSchema,
  RejectsListSmsRequestSchema,
} from '../components'

export const rejectsHandler = new Hono()
  .post('/rejects/add', tbValidator('json', RejectsAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/add-sms', tbValidator('json', RejectsAddSmsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/list', tbValidator('json', RejectsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/list-sms', tbValidator('json', RejectsListSmsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/delete', tbValidator('json', RejectsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rejects/delete-sms', tbValidator('json', RejectsDeleteSmsRequestSchema), (c) => { throw new Error('Not implemented') })
