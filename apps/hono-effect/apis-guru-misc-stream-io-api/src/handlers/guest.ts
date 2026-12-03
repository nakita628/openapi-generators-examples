import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GuestRequestSchema } from '../components'

export const guestHandler = new Hono().post(
  '/guest',
  sValidator('json', Schema.toStandardSchemaV1(GuestRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
