import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  IssuesSearchRequestSchema,
  IssuesSubscribeRequestSchema,
  IssuesGetRequestSchema,
} from '../components'

export const issuesHandler = new Hono()
  .post('/issues/search', sValidator('json', IssuesSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/issues/get', sValidator('json', IssuesGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/issues/subscribe', sValidator('json', IssuesSubscribeRequestSchema), (c) => { throw new Error('Not implemented') })
