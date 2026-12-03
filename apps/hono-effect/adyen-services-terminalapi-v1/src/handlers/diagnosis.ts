import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DiagnosisRequestSchema } from '../components'

export const diagnosisHandler = new Hono().post(
  '/diagnosis',
  sValidator('json', Schema.toStandardSchemaV1(DiagnosisRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
