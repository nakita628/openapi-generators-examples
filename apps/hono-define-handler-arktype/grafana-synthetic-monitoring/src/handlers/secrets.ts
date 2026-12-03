import { Hono } from 'hono'
import {
  getSecretsHandler,
  postSecretsHandler,
  getSecretsFindByLabelsHandler,
  getSecretsIdHandler,
  putSecretsIdHandler,
  deleteSecretsIdHandler,
  getSecretsIdDecryptHandler,
} from '../routes'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    getSecretsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secrets',
    postSecretsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/find_by_labels',
    getSecretsFindByLabelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/:id',
    getSecretsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/secrets/:id',
    putSecretsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/secrets/:id',
    deleteSecretsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/:id/decrypt',
    getSecretsIdDecryptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
