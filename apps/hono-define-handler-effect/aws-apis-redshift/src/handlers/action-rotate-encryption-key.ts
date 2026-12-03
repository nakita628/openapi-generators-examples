import { Hono } from 'hono'
import {
  getActionRotateEncryptionKeyHandler,
  postActionRotateEncryptionKeyHandler,
} from '../routes'

export const actionRotateEncryptionKeyHandler = new Hono()
  .get(
    '/#Action=RotateEncryptionKey',
    getActionRotateEncryptionKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RotateEncryptionKey',
    postActionRotateEncryptionKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
