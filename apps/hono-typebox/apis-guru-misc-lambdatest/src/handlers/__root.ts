import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ScreenshotPayloadSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  tbValidator('json', ScreenshotPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
