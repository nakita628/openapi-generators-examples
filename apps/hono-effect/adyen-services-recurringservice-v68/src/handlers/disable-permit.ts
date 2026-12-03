import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DisablePermitRequestSchema } from '../components'

export const disablePermitHandler = new Hono().post(
  '/disablePermit',
  sValidator('json', Schema.toStandardSchemaV1(DisablePermitRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
