import { Hono } from 'hono'
import {
  getRegistrycredentialsHandler,
  postRegistrycredentialsHandler,
  getRegistrycredentialsRegistryCredentialIdHandler,
  deleteRegistrycredentialsRegistryCredentialIdHandler,
  patchRegistrycredentialsRegistryCredentialIdHandler,
} from '../routes'

export const registrycredentialsHandler = new Hono()
  .get(
    '/registrycredentials',
    getRegistrycredentialsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registrycredentials',
    postRegistrycredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrycredentials/:registryCredentialId',
    getRegistrycredentialsRegistryCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/registrycredentials/:registryCredentialId',
    deleteRegistrycredentialsRegistryCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/registrycredentials/:registryCredentialId',
    patchRegistrycredentialsRegistryCredentialIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
