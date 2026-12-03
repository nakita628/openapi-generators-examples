import { Hono } from 'hono'
import { getActionGetSSHPublicKeyHandler, postActionGetSSHPublicKeyHandler } from '../routes'

export const actionGetSshPublicKeyHandler = new Hono()
  .get(
    '/#Action=GetSSHPublicKey',
    getActionGetSSHPublicKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSSHPublicKey',
    postActionGetSSHPublicKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
