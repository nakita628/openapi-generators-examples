import { Hono } from 'hono'
import {
  getOcsV2PhpAppsFederationApiV1SharedSecretHandler,
  postOcsV2PhpAppsFederationApiV1RequestSharedSecretHandler,
  getOcsV2PhpCloudSharedSecretHandler,
  postOcsV2PhpCloudSharedSecretHandler,
  getOcsV2PhpAppsFederationTrustedServersHandler,
  postOcsV2PhpAppsFederationTrustedServersHandler,
  deleteOcsV2PhpAppsFederationTrustedServersIdHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/federation/api/v1/shared-secret',
    getOcsV2PhpAppsFederationApiV1SharedSecretHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/federation/api/v1/request-shared-secret',
    postOcsV2PhpAppsFederationApiV1RequestSharedSecretHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/shared-secret',
    getOcsV2PhpCloudSharedSecretHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/shared-secret',
    postOcsV2PhpCloudSharedSecretHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/federation/trusted-servers',
    getOcsV2PhpAppsFederationTrustedServersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/federation/trusted-servers',
    postOcsV2PhpAppsFederationTrustedServersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/federation/trusted-servers/:id',
    deleteOcsV2PhpAppsFederationTrustedServersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
