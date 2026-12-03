import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmployersSearchRequestSchema } from '../components'

export const employersHandler = new Hono().post(
  '/employers/search',
  sValidator('json', Schema.toStandardSchemaV1(EmployersSearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
