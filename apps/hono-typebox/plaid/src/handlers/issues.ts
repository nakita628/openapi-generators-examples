import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  IssuesSearchRequestSchema,
  IssuesSubscribeRequestSchema,
  IssuesGetRequestSchema,
} from '../components'

export const issuesHandler = new Hono()
  .post('/issues/search', tbValidator('json', IssuesSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/issues/get', tbValidator('json', IssuesGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/issues/subscribe', tbValidator('json', IssuesSubscribeRequestSchema), (c) => { throw new Error('Not implemented') })
