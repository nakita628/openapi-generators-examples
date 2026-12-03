import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SubjectErasureByPspReferenceRequestSchema } from '../components'

export const requestSubjectErasureHandler = new Hono().post(
  '/requestSubjectErasure',
  tbValidator('json', SubjectErasureByPspReferenceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
