import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ScreenshotPayloadSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  sValidator('json', ScreenshotPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
