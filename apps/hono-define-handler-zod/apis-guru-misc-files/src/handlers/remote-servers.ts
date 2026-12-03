import { Hono } from 'hono'
import {
  getRemoteServersHandler,
  postRemoteServersHandler,
  getRemoteServersIdHandler,
  deleteRemoteServersIdHandler,
  patchRemoteServersIdHandler,
  getRemoteServersIdConfigurationFileHandler,
  postRemoteServersIdConfigurationFileHandler,
} from '../routes'

export const remoteServersHandler = new Hono()
  .get(
    '/remote_servers',
    getRemoteServersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/remote_servers',
    postRemoteServersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/remote_servers/:id',
    getRemoteServersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/remote_servers/:id',
    deleteRemoteServersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/remote_servers/:id',
    patchRemoteServersIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/remote_servers/:id/configuration_file',
    getRemoteServersIdConfigurationFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/remote_servers/:id/configuration_file',
    postRemoteServersIdConfigurationFileHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
