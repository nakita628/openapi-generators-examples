import { Hono } from 'hono'
import {
  postV1LocationGenerateRandomBytesHandler,
  getV1NameHandler,
  patchV1NameHandler,
  getV1NameLocationsHandler,
  getV1NamePublicKeyHandler,
  postV1NameAsymmetricDecryptHandler,
  postV1NameAsymmetricSignHandler,
  postV1NameDecryptHandler,
  postV1NameDestroyHandler,
  postV1NameEncryptHandler,
  postV1NameMacSignHandler,
  postV1NameMacVerifyHandler,
  postV1NameRestoreHandler,
  postV1NameUpdatePrimaryVersionHandler,
  getV1NameVerifyConnectivityHandler,
  getV1ParentCryptoKeyVersionsHandler,
  postV1ParentCryptoKeyVersionsHandler,
  postV1ParentCryptoKeyVersionsImportHandler,
  getV1ParentCryptoKeysHandler,
  postV1ParentCryptoKeysHandler,
  getV1ParentEkmConnectionsHandler,
  postV1ParentEkmConnectionsHandler,
  getV1ParentImportJobsHandler,
  postV1ParentImportJobsHandler,
  getV1ParentKeyRingsHandler,
  postV1ParentKeyRingsHandler,
  getV1ResourceGetIamPolicyHandler,
  postV1ResourceSetIamPolicyHandler,
  postV1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:location:generateRandomBytes',
    postV1LocationGenerateRandomBytesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/locations',
    getV1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/publicKey',
    getV1NamePublicKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:asymmetricDecrypt',
    postV1NameAsymmetricDecryptHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:asymmetricSign',
    postV1NameAsymmetricSignHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:decrypt',
    postV1NameDecryptHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:destroy',
    postV1NameDestroyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:encrypt',
    postV1NameEncryptHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:macSign',
    postV1NameMacSignHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:macVerify',
    postV1NameMacVerifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:restore',
    postV1NameRestoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:updatePrimaryVersion',
    postV1NameUpdatePrimaryVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name:verifyConnectivity',
    getV1NameVerifyConnectivityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/cryptoKeyVersions',
    getV1ParentCryptoKeyVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/cryptoKeyVersions',
    postV1ParentCryptoKeyVersionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/cryptoKeyVersions:import',
    postV1ParentCryptoKeyVersionsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/cryptoKeys',
    getV1ParentCryptoKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/cryptoKeys',
    postV1ParentCryptoKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/ekmConnections',
    getV1ParentEkmConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/ekmConnections',
    postV1ParentEkmConnectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/importJobs',
    getV1ParentImportJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/importJobs',
    postV1ParentImportJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/keyRings',
    getV1ParentKeyRingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/keyRings',
    postV1ParentKeyRingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:resource:getIamPolicy',
    getV1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:setIamPolicy',
    postV1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:testIamPermissions',
    postV1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
