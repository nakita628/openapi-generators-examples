import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  IdentityGetRequestSchema,
  IdentityMatchRequestSchema,
  IdentityMatchListRequestSchema,
  IdentityRefreshRequestSchema,
  IdentityDocumentsUploadsGetRequestSchema,
} from '../components'

export const identityHandler = new Hono()
  .post('/identity/get', tbValidator('json', IdentityGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/identity/documents/uploads/get',
    tbValidator('json', IdentityDocumentsUploadsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/identity/match', tbValidator('json', IdentityMatchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/identity/match/list', tbValidator('json', IdentityMatchListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/identity/refresh', tbValidator('json', IdentityRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
