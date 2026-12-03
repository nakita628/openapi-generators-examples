import { Hono } from 'hono'
import {
  getActionEnableEbsEncryptionByDefaultHandler,
  postActionEnableEbsEncryptionByDefaultHandler,
} from '../routes'

export const actionEnableEbsEncryptionByDefaultHandler = new Hono()
  .get(
    '/#Action=EnableEbsEncryptionByDefault',
    getActionEnableEbsEncryptionByDefaultHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableEbsEncryptionByDefault',
    postActionEnableEbsEncryptionByDefaultHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
