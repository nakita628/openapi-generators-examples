import { Hono } from 'hono'
import {
  postIdentityGetHandler,
  postIdentityDocumentsUploadsGetHandler,
  postIdentityMatchHandler,
  postIdentityMatchListHandler,
  postIdentityRefreshHandler,
} from '../routes'

export const identityHandler = new Hono()
  .post(
    '/identity/get',
    postIdentityGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identity/documents/uploads/get',
    postIdentityDocumentsUploadsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identity/match',
    postIdentityMatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identity/match/list',
    postIdentityMatchListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identity/refresh',
    postIdentityRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
