import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SetupSchema } from '../components'

export const setupHandler = new Hono().post(
  '/Setup',
  tbValidator(
    'header',
    Type.Object({
      'xero-tenant-id': Type.String(),
      'idempotency-key': Type.Optional(Type.String()),
    }),
  ),
  tbValidator('json', SetupSchema),
  (c) => { throw new Error('Not implemented') },
)
