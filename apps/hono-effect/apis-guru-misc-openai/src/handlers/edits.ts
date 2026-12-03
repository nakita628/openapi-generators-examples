import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateEditRequestSchema } from '../components'

export const editsHandler = new Hono().post(
  '/edits',
  sValidator('json', Schema.toStandardSchemaV1(CreateEditRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
