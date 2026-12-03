import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RebootandFactoryResetRequestSchema } from '../components'

export const rebootHandler = new Hono().post(
  '/reboot',
  sValidator('json', Schema.toStandardSchemaV1(RebootandFactoryResetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
