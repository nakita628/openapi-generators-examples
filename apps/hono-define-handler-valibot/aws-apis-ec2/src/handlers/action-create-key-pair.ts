import { Hono } from 'hono'
import { getActionCreateKeyPairHandler, postActionCreateKeyPairHandler } from '../routes'

export const actionCreateKeyPairHandler = new Hono()
  .get(
    '/#Action=CreateKeyPair',
    getActionCreateKeyPairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateKeyPair',
    postActionCreateKeyPairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
