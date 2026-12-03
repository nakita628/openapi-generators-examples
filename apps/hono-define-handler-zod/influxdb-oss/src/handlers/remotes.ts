import { Hono } from 'hono'
import {
  getRemotesHandler,
  postRemotesHandler,
  getRemotesRemoteIDHandler,
  deleteRemotesRemoteIDHandler,
  patchRemotesRemoteIDHandler,
} from '../routes'

export const remotesHandler = new Hono()
  .get(
    '/remotes',
    getRemotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/remotes',
    postRemotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/remotes/:remoteID',
    getRemotesRemoteIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/remotes/:remoteID',
    deleteRemotesRemoteIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/remotes/:remoteID',
    patchRemotesRemoteIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
