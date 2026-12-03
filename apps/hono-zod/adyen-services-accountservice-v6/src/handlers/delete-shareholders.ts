import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeleteShareholderRequestSchema } from '../components'

export const deleteShareholdersHandler = new Hono().post(
  '/deleteShareholders',
  sValidator('json', DeleteShareholderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
