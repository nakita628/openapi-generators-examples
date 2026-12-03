import { Hono } from 'hono'
import {
  getSshKeysHandler,
  postSshKeysHandler,
  getSshKeysIdHandler,
  putSshKeysIdHandler,
  deleteSshKeysIdHandler,
} from '../routes'

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    getSshKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ssh-keys',
    postSshKeysHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ssh-keys/:id',
    getSshKeysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ssh-keys/:id',
    putSshKeysIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ssh-keys/:id',
    deleteSshKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
