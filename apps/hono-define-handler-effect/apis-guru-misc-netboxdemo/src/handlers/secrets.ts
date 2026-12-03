import { Hono } from 'hono'
import {
  getSecretsGenerateRsaKeyPairIndexHandler,
  postSecretsGetSessionKeyIndexHandler,
  getSecretsSecretRolesIndexHandler,
  postSecretsSecretRolesIndexHandler,
  getSecretsSecretRolesIdIndexHandler,
  putSecretsSecretRolesIdIndexHandler,
  deleteSecretsSecretRolesIdIndexHandler,
  patchSecretsSecretRolesIdIndexHandler,
  getSecretsSecretsIndexHandler,
  postSecretsSecretsIndexHandler,
  getSecretsSecretsIdIndexHandler,
  putSecretsSecretsIdIndexHandler,
  deleteSecretsSecretsIdIndexHandler,
  patchSecretsSecretsIdIndexHandler,
} from '../routes'

export const secretsHandler = new Hono()
  .get(
    '/secrets/generate-rsa-key-pair/',
    getSecretsGenerateRsaKeyPairIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secrets/get-session-key/',
    postSecretsGetSessionKeyIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/secret-roles/',
    getSecretsSecretRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secrets/secret-roles/',
    postSecretsSecretRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/secret-roles/:id/',
    getSecretsSecretRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/secrets/secret-roles/:id/',
    putSecretsSecretRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/secrets/secret-roles/:id/',
    deleteSecretsSecretRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/secrets/secret-roles/:id/',
    patchSecretsSecretRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/secrets/',
    getSecretsSecretsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secrets/secrets/',
    postSecretsSecretsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secrets/secrets/:id/',
    getSecretsSecretsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/secrets/secrets/:id/',
    putSecretsSecretsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/secrets/secrets/:id/',
    deleteSecretsSecretsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/secrets/secrets/:id/',
    patchSecretsSecretsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
