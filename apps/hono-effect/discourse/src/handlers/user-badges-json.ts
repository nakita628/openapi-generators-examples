import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const userBadgesJsonHandler = new Hono().post(
  '/user_badges.json',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown]))),
  (c) => { throw new Error('Not implemented') },
)
