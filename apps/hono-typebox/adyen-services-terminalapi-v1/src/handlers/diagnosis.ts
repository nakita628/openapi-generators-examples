import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DiagnosisRequestSchema } from '../components'

export const diagnosisHandler = new Hono().post(
  '/diagnosis',
  tbValidator('json', DiagnosisRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
