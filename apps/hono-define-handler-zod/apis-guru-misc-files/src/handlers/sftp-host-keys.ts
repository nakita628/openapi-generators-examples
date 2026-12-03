import { Hono } from 'hono'
import {
  getSftpHostKeysHandler,
  postSftpHostKeysHandler,
  getSftpHostKeysIdHandler,
  deleteSftpHostKeysIdHandler,
  patchSftpHostKeysIdHandler,
} from '../routes'

export const sftpHostKeysHandler = new Hono()
  .get(
    '/sftp_host_keys',
    getSftpHostKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sftp_host_keys',
    postSftpHostKeysHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sftp_host_keys/:id',
    getSftpHostKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sftp_host_keys/:id',
    deleteSftpHostKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sftp_host_keys/:id',
    patchSftpHostKeysIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
