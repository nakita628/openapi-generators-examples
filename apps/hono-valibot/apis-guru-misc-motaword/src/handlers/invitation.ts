import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FileNeedsVendorSchema } from '../components'

export const invitationHandler = new Hono().post(
  '/invitation/vendors',
  sValidator('json', v.array(FileNeedsVendorSchema)),
  (c) => { throw new Error('Not implemented') },
)
