import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MissionStickerRequestSchema } from '../components'

export const shopHandler = new Hono().post(
  '/shop/v3/mission',
  tbValidator('json', MissionStickerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
