import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DocumentFieldDetectionRequestSchema } from '../components'

export const documentHandler = new Hono().post(
  '/document/detect_fields',
  sValidator('json', DocumentFieldDetectionRequestSchema),
  sValidator('form', DocumentFieldDetectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
