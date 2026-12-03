import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DiagnosisRequestSchema } from '../components'

export const diagnosisHandler = new Hono().post(
  '/diagnosis',
  sValidator('json', DiagnosisRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
