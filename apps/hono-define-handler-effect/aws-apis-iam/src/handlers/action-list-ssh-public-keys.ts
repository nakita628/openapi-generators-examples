import { Hono } from 'hono'
import { getActionListSSHPublicKeysHandler, postActionListSSHPublicKeysHandler } from '../routes'

export const actionListSshPublicKeysHandler = new Hono()
  .get(
    '/#Action=ListSSHPublicKeys',
    getActionListSSHPublicKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListSSHPublicKeys',
    postActionListSSHPublicKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
