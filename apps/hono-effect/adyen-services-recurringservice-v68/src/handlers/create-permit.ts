import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreatePermitRequestSchema } from '../components'

export const createPermitHandler = new Hono().post(
  '/createPermit',
  sValidator('json', Schema.toStandardSchemaV1(CreatePermitRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
