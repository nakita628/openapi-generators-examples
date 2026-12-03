import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoredValueIssueRequestSchema } from '../components'

export const issueHandler = new Hono().post(
  '/issue',
  sValidator('json', Schema.toStandardSchemaV1(StoredValueIssueRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
