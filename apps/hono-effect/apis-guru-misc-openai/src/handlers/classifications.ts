import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateClassificationRequestSchema } from '../components'

export const classificationsHandler = new Hono().post(
  '/classifications',
  sValidator('json', Schema.toStandardSchemaV1(CreateClassificationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
