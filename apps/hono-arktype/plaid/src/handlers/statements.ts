import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  StatementsListRequestSchema,
  StatementsDownloadRequestSchema,
  StatementsRefreshRequestSchema,
} from '../components'

export const statementsHandler = new Hono()
  .post('/statements/list', sValidator('json', StatementsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/statements/download', sValidator('json', StatementsDownloadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/statements/refresh', sValidator('json', StatementsRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
