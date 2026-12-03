import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DocumentFieldDetectionRequestSchema } from '../components'

export const documentHandler = new Hono().post(
  '/document/detect_fields',
  tbValidator('json', DocumentFieldDetectionRequestSchema),
  tbValidator('form', DocumentFieldDetectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
