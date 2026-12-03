import { Hono } from 'hono'
import {
  postOcsV2PhpCloudSharesHandler,
  postOcsV2PhpCloudSharesIdReshareHandler,
  postOcsV2PhpCloudSharesIdPermissionsHandler,
  postOcsV2PhpCloudSharesIdAcceptHandler,
  postOcsV2PhpCloudSharesIdDeclineHandler,
  postOcsV2PhpCloudSharesIdUnshareHandler,
  postOcsV2PhpCloudSharesIdRevokeHandler,
  postOcsV2PhpCloudSharesIdMoveHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/cloud/shares',
    postOcsV2PhpCloudSharesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/reshare',
    postOcsV2PhpCloudSharesIdReshareHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/permissions',
    postOcsV2PhpCloudSharesIdPermissionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/accept',
    postOcsV2PhpCloudSharesIdAcceptHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/decline',
    postOcsV2PhpCloudSharesIdDeclineHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/unshare',
    postOcsV2PhpCloudSharesIdUnshareHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/revoke',
    postOcsV2PhpCloudSharesIdRevokeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/move',
    postOcsV2PhpCloudSharesIdMoveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
