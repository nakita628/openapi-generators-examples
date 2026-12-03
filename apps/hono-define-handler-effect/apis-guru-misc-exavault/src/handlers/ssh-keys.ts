import { Hono } from 'hono'
import {
  getSshKeysHandler,
  postSshKeysHandler,
  getSshKeysIdHandler,
  deleteSshKeysIdHandler,
} from '../routes'

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    getSshKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ssh-keys',
    postSshKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ssh-keys/:id',
    getSshKeysIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ssh-keys/:id',
    deleteSshKeysIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
