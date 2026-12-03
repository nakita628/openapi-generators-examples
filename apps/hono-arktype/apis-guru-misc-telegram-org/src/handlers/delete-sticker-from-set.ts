import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deleteStickerFromSetHandler = new Hono().post(
  '/deleteStickerFromSet',
  sValidator('json', type({ sticker: type('string').describe('File identifier of the sticker') })),
  sValidator('form', type({ sticker: type('string').describe('File identifier of the sticker') })),
  (c) => { throw new Error('Not implemented') },
)
