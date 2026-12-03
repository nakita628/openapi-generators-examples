import { Hono } from 'hono'
import {
  postDeploysDeployIdCancelHandler,
  getDeploysDeployIdHandler,
  deleteDeploysDeployIdHandler,
  postDeploysDeployIdLockHandler,
  postDeploysDeployIdUnlockHandler,
  putDeploysDeployIdFilesPathHandler,
  putDeploysDeployIdFunctionsNameHandler,
  putDeploysDeployIdServerCodeShaHandler,
  putDeploysDeployIdEdgeFunctionsCodeShaHandler,
} from '../routes'

export const deploysHandler = new Hono()
  .post(
    '/deploys/:deploy_id/cancel',
    postDeploysDeployIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deploys/:deploy_id',
    getDeploysDeployIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/deploys/:deploy_id',
    deleteDeploysDeployIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deploys/:deploy_id/lock',
    postDeploysDeployIdLockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deploys/:deploy_id/unlock',
    postDeploysDeployIdUnlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/deploys/:deploy_id/files/:path',
    putDeploysDeployIdFilesPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/deploys/:deploy_id/functions/:name',
    putDeploysDeployIdFunctionsNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/deploys/:deploy_id/server/:code_sha',
    putDeploysDeployIdServerCodeShaHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/deploys/:deploy_id/edge_functions/:code_sha',
    putDeploysDeployIdEdgeFunctionsCodeShaHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
