import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CaptureRequestSchema } from '../components'

export const captureHandler = new Hono().post(
  '/capture',
  sValidator('json', CaptureRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
