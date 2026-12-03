import { Hono } from 'hono'
import {
  getActionGetEbsEncryptionByDefaultHandler,
  postActionGetEbsEncryptionByDefaultHandler,
} from '../routes'

export const actionGetEbsEncryptionByDefaultHandler = new Hono()
  .get(
    '/#Action=GetEbsEncryptionByDefault',
    getActionGetEbsEncryptionByDefaultHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetEbsEncryptionByDefault',
    postActionGetEbsEncryptionByDefaultHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
