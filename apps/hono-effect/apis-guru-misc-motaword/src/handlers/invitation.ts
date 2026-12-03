import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FileNeedsVendorSchema } from '../components'

export const invitationHandler = new Hono().post(
  '/invitation/vendors',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Array(FileNeedsVendorSchema))),
  (c) => { throw new Error('Not implemented') },
)
