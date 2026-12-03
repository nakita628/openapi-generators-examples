import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SystemOneRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/systemone',
  sValidator('json', Schema.toStandardSchemaV1(SystemOneRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
