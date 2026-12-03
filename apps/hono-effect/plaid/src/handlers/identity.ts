import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  IdentityGetRequestSchema,
  IdentityMatchRequestSchema,
  IdentityMatchListRequestSchema,
  IdentityRefreshRequestSchema,
  IdentityDocumentsUploadsGetRequestSchema,
} from '../components'

export const identityHandler = new Hono()
  .post(
    '/identity/get',
    sValidator('json', Schema.toStandardSchemaV1(IdentityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity/documents/uploads/get',
    sValidator('json', Schema.toStandardSchemaV1(IdentityDocumentsUploadsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity/match',
    sValidator('json', Schema.toStandardSchemaV1(IdentityMatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity/match/list',
    sValidator('json', Schema.toStandardSchemaV1(IdentityMatchListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity/refresh',
    sValidator('json', Schema.toStandardSchemaV1(IdentityRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
