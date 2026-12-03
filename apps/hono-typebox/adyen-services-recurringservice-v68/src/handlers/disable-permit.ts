import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DisablePermitRequestSchema } from '../components'

export const disablePermitHandler = new Hono().post(
  '/disablePermit',
  tbValidator('json', DisablePermitRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
