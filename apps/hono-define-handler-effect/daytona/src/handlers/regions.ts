import { Hono } from 'hono'
import {
  getRegionsHandler,
  postRegionsHandler,
  getRegionsIdHandler,
  deleteRegionsIdHandler,
  patchRegionsIdHandler,
  postRegionsIdRegenerateProxyApiKeyHandler,
  postRegionsIdRegenerateSshGatewayApiKeyHandler,
  postRegionsIdRegenerateSnapshotManagerCredentialsHandler,
} from '../routes'

export const regionsHandler = new Hono()
  .get(
    '/regions',
    getRegionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/regions',
    postRegionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/regions/:id',
    getRegionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/regions/:id',
    deleteRegionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/regions/:id',
    patchRegionsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/regions/:id/regenerate-proxy-api-key',
    postRegionsIdRegenerateProxyApiKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/regions/:id/regenerate-ssh-gateway-api-key',
    postRegionsIdRegenerateSshGatewayApiKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/regions/:id/regenerate-snapshot-manager-credentials',
    postRegionsIdRegenerateSnapshotManagerCredentialsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
