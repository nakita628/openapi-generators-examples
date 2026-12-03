import { Hono } from 'hono'
import {
  getSecretsHandler,
  getSecretsAccountKindIdentifierHandler,
  postSecretsAccountKindIdentifierHandler,
} from '../routes'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    getSecretsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/:account/:kind/:identifier',
    getSecretsAccountKindIdentifierHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secrets/:account/:kind/:identifier',
    postSecretsAccountKindIdentifierHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
