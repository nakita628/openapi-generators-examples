import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EmploymentVerificationGetRequestSchema } from '../components'

export const employmentHandler = new Hono().post(
  '/employment/verification/get',
  tbValidator('json', EmploymentVerificationGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
