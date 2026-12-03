import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ManagerLoginRequestSchema } from '../components'

export const managerHandler = new Hono().post(
  '/manager/login',
  sValidator('json', ManagerLoginRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
