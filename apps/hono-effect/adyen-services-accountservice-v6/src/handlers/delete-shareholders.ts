import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteShareholderRequestSchema } from '../components'

export const deleteShareholdersHandler = new Hono().post(
  '/deleteShareholders',
  sValidator('json', Schema.toStandardSchemaV1(DeleteShareholderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
