import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MissionStickerRequestSchema } from '../components'

export const shopHandler = new Hono().post(
  '/shop/v3/mission',
  sValidator('json', MissionStickerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
