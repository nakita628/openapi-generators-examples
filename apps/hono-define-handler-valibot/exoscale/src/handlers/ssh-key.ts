import { Hono } from 'hono'
import {
  getSshKeyNameHandler,
  deleteSshKeyNameHandler,
  getSshKeyHandler,
  postSshKeyHandler,
} from '../routes'

export const sshKeyHandler = new Hono()
  .get(
    '/ssh-key/:name',
    getSshKeyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ssh-key/:name',
    deleteSshKeyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ssh-key',
    getSshKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ssh-key',
    postSshKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
