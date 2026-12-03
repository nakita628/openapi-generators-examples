import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CheckPushRequestSchema } from '../components'

export const checkPushHandler = new Hono().post(
  '/check_push',
  sValidator('json', Schema.toStandardSchemaV1(CheckPushRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
