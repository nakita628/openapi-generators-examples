import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DisablePermitRequestSchema } from '../components'

export const disablePermitHandler = new Hono().post(
  '/disablePermit',
  sValidator('json', DisablePermitRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
