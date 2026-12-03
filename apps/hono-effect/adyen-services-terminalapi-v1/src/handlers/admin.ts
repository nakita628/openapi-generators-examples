import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AdminRequestSchema } from '../components'

export const adminHandler = new Hono().post(
  '/admin',
  sValidator('json', Schema.toStandardSchemaV1(AdminRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
