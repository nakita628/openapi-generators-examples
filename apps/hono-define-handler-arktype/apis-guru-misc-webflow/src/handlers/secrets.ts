import { Hono } from 'hono'
import {
  getSecretsHandler,
  postSecretsHandler,
  optionsSecretsHandler,
  deleteSecretsSecretIdHandler,
  optionsSecretsSecretIdHandler,
  patchSecretsSecretIdHandler,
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
  .options(
    '/secrets',
    optionsSecretsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/secrets/:secretId',
    deleteSecretsSecretIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/secrets/:secretId',
    optionsSecretsSecretIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/secrets/:secretId',
    patchSecretsSecretIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
