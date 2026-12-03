import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authDeleteHandler = new Hono().post(
  '/auth.delete',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
