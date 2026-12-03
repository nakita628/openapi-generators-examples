import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ManagerLoginRequestSchema } from '../components'

export const managerHandler = new Hono().post(
  '/manager/login',
  sValidator('json', Schema.toStandardSchemaV1(ManagerLoginRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
