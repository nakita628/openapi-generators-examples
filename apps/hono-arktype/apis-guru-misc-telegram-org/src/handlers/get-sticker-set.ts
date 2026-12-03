import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getStickerSetHandler = new Hono().post(
  '/getStickerSet',
  sValidator('json', type({ name: type('string').describe('Name of the sticker set') })),
  sValidator('form', type({ name: type('string').describe('Name of the sticker set') })),
  (c) => { throw new Error('Not implemented') },
)
