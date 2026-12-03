import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  IssuesSearchRequestSchema,
  IssuesSubscribeRequestSchema,
  IssuesGetRequestSchema,
} from '../components'

export const issuesHandler = new Hono()
  .post(
    '/issues/search',
    sValidator('json', Schema.toStandardSchemaV1(IssuesSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issues/get',
    sValidator('json', Schema.toStandardSchemaV1(IssuesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issues/subscribe',
    sValidator('json', Schema.toStandardSchemaV1(IssuesSubscribeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
