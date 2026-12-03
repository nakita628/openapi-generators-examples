import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreatePermitRequestSchema } from '../components'

export const createPermitHandler = new Hono().post(
  '/createPermit',
  tbValidator('json', CreatePermitRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
