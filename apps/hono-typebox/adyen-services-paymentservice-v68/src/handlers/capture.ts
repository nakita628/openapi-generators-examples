import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CaptureRequestSchema } from '../components'

export const captureHandler = new Hono().post(
  '/capture',
  tbValidator('json', CaptureRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
