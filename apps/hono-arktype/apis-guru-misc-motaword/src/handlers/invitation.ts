import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FileNeedsVendorSchema } from '../components'

export const invitationHandler = new Hono().post(
  '/invitation/vendors',
  sValidator('json', type(FileNeedsVendorSchema).array()),
  (c) => { throw new Error('Not implemented') },
)
