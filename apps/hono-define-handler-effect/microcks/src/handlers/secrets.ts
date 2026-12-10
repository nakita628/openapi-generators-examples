import { Hono } from 'hono'
import {
  getSecretsHandler,
  postSecretsHandler,
  getSecretsIdHandler,
  putSecretsIdHandler,
  deleteSecretsIdHandler,
  getSecretsCountHandler,
} from '../routes'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    getSecretsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secrets',
    postSecretsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/:id',
    getSecretsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/secrets/:id',
    putSecretsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/secrets/:id',
    deleteSecretsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/count',
    getSecretsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
