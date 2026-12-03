import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreatePermitRequestSchema } from '../components'

export const createPermitHandler = new Hono().post(
  '/createPermit',
  sValidator('json', CreatePermitRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
