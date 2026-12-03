import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmploymentVerificationGetRequestSchema } from '../components'

export const employmentHandler = new Hono().post(
  '/employment/verification/get',
  sValidator('json', Schema.toStandardSchemaV1(EmploymentVerificationGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
