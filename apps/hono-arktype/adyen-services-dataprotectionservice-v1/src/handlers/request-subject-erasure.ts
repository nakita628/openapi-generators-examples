import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SubjectErasureByPspReferenceRequestSchema } from '../components'

export const requestSubjectErasureHandler = new Hono().post(
  '/requestSubjectErasure',
  sValidator('json', SubjectErasureByPspReferenceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
