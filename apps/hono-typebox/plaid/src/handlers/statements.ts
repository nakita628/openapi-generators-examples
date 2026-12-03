import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  StatementsListRequestSchema,
  StatementsDownloadRequestSchema,
  StatementsRefreshRequestSchema,
} from '../components'

export const statementsHandler = new Hono()
  .post('/statements/list', tbValidator('json', StatementsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/statements/download', tbValidator('json', StatementsDownloadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/statements/refresh', tbValidator('json', StatementsRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
