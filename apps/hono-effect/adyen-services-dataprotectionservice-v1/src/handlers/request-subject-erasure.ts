import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SubjectErasureByPspReferenceRequestSchema } from '../components'

export const requestSubjectErasureHandler = new Hono().post(
  '/requestSubjectErasure',
  sValidator('json', Schema.toStandardSchemaV1(SubjectErasureByPspReferenceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
