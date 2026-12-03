import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FileNeedsVendorSchema } from '../components'

export const invitationHandler = new Hono().post(
  '/invitation/vendors',
  sValidator('json', z.array(FileNeedsVendorSchema)),
  (c) => { throw new Error('Not implemented') },
)
