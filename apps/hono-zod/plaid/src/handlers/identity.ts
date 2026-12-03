import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  IdentityGetRequestSchema,
  IdentityMatchRequestSchema,
  IdentityMatchListRequestSchema,
  IdentityRefreshRequestSchema,
  IdentityDocumentsUploadsGetRequestSchema,
} from '../components'

export const identityHandler = new Hono()
  .post('/identity/get', sValidator('json', IdentityGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/identity/documents/uploads/get',
    sValidator('json', IdentityDocumentsUploadsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/identity/match', sValidator('json', IdentityMatchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/identity/match/list', sValidator('json', IdentityMatchListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/identity/refresh', sValidator('json', IdentityRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
