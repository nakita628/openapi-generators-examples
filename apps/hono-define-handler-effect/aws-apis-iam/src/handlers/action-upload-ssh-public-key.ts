import { Hono } from 'hono'
import { getActionUploadSSHPublicKeyHandler, postActionUploadSSHPublicKeyHandler } from '../routes'

export const actionUploadSshPublicKeyHandler = new Hono()
  .get(
    '/#Action=UploadSSHPublicKey',
    getActionUploadSSHPublicKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UploadSSHPublicKey',
    postActionUploadSSHPublicKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
