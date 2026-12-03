import { Hono } from 'hono'
import { getActionImportKeyPairHandler, postActionImportKeyPairHandler } from '../routes'

export const actionImportKeyPairHandler = new Hono()
  .get(
    '/#Action=ImportKeyPair',
    getActionImportKeyPairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ImportKeyPair',
    postActionImportKeyPairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
