import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  patchV1betaNameHandler,
  getV1betaNameLoginProfileHandler,
  postV1betaParentSshPublicKeysHandler,
  postV1betaParentImportSshPublicKeyHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta/:name',
    deleteV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta/:name',
    patchV1betaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:name/loginProfile',
    getV1betaNameLoginProfileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/sshPublicKeys',
    postV1betaParentSshPublicKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent:importSshPublicKey',
    postV1betaParentImportSshPublicKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
