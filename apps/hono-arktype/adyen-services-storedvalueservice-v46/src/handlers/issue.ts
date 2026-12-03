import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StoredValueIssueRequestSchema } from '../components'

export const issueHandler = new Hono().post(
  '/issue',
  sValidator('json', StoredValueIssueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
