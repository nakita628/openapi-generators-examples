import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ManagerLoginRequestSchema } from '../components'

export const managerHandler = new Hono().post(
  '/manager/login',
  tbValidator('json', ManagerLoginRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
