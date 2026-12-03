import { Hono } from 'hono'
import {
  getOwnershipHandler,
  postOwnershipInstallHandler,
  postOwnershipUninstallOwnershipIdHandler,
  getOwnershipOwnershipIdHandler,
  postOwnershipOwnershipIdHandler,
  patchOwnershipOwnershipIdHandler,
} from '../routes'

export const ownershipHandler = new Hono()
  .get(
    '/ownership',
    getOwnershipHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ownership/install',
    postOwnershipInstallHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ownership/uninstall/:ownershipId',
    postOwnershipUninstallOwnershipIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ownership/:ownershipId',
    getOwnershipOwnershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ownership/:ownershipId',
    postOwnershipOwnershipIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ownership/:ownershipId',
    patchOwnershipOwnershipIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
