import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeleteShareholderRequestSchema } from '../components'

export const deleteShareholdersHandler = new Hono().post(
  '/deleteShareholders',
  tbValidator('json', DeleteShareholderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
