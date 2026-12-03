import { Hono } from 'hono'
import {
  getActionDisableEbsEncryptionByDefaultHandler,
  postActionDisableEbsEncryptionByDefaultHandler,
} from '../routes'

export const actionDisableEbsEncryptionByDefaultHandler = new Hono()
  .get(
    '/#Action=DisableEbsEncryptionByDefault',
    getActionDisableEbsEncryptionByDefaultHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableEbsEncryptionByDefault',
    postActionDisableEbsEncryptionByDefaultHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
