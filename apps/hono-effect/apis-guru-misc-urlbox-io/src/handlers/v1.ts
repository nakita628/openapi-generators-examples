import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RenderRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/render/sync',
  sValidator('json', Schema.toStandardSchemaV1(RenderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
