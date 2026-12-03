import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SetEurekaInfoRequestSchema } from '../components'

export const setEurekaInfoHandler = new Hono().post(
  '/set_eureka_info',
  sValidator('json', Schema.toStandardSchemaV1(SetEurekaInfoRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
