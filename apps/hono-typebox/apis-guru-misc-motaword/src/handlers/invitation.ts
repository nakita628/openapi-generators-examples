import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FileNeedsVendorSchema } from '../components'

export const invitationHandler = new Hono().post(
  '/invitation/vendors',
  tbValidator('json', Type.Array(FileNeedsVendorSchema)),
  (c) => { throw new Error('Not implemented') },
)
