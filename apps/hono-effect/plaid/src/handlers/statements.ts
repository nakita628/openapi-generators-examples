import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  StatementsListRequestSchema,
  StatementsDownloadRequestSchema,
  StatementsRefreshRequestSchema,
} from '../components'

export const statementsHandler = new Hono()
  .post(
    '/statements/list',
    sValidator('json', Schema.toStandardSchemaV1(StatementsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/statements/download',
    sValidator('json', Schema.toStandardSchemaV1(StatementsDownloadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/statements/refresh',
    sValidator('json', Schema.toStandardSchemaV1(StatementsRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
