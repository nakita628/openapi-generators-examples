import { Hono } from 'hono'
import { getActionDeleteSSHPublicKeyHandler, postActionDeleteSSHPublicKeyHandler } from '../routes'

export const actionDeleteSshPublicKeyHandler = new Hono()
  .get(
    '/#Action=DeleteSSHPublicKey',
    getActionDeleteSSHPublicKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSSHPublicKey',
    postActionDeleteSSHPublicKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
