import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MissionStickerRequestSchema } from '../components'

export const shopHandler = new Hono().post(
  '/shop/v3/mission',
  sValidator('json', Schema.toStandardSchemaV1(MissionStickerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
