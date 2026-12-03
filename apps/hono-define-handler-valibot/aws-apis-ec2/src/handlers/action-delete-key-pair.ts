import { Hono } from 'hono'
import { getActionDeleteKeyPairHandler, postActionDeleteKeyPairHandler } from '../routes'

export const actionDeleteKeyPairHandler = new Hono()
  .get(
    '/#Action=DeleteKeyPair',
    getActionDeleteKeyPairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteKeyPair',
    postActionDeleteKeyPairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
