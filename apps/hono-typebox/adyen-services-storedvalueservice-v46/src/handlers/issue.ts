import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StoredValueIssueRequestSchema } from '../components'

export const issueHandler = new Hono().post(
  '/issue',
  tbValidator('json', StoredValueIssueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
