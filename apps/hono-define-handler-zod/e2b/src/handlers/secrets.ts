import { Hono } from 'hono'
import {
  getSecretsHandler,
  postSecretsHandler,
  getSecretsSecretIDHandler,
  postSecretsSecretIDHandler,
  deleteSecretsSecretIDHandler,
} from '../routes'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    getSecretsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secrets',
    postSecretsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/:secretID',
    getSecretsSecretIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secrets/:secretID',
    postSecretsSecretIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/secrets/:secretID',
    deleteSecretsSecretIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
