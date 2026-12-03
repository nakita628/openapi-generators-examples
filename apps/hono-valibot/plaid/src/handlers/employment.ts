import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EmploymentVerificationGetRequestSchema } from '../components'

export const employmentHandler = new Hono().post(
  '/employment/verification/get',
  sValidator('json', EmploymentVerificationGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
