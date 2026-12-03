import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CaptureRequestSchema } from '../components'

export const captureHandler = new Hono().post(
  '/capture',
  sValidator('json', Schema.toStandardSchemaV1(CaptureRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
