import { Hono } from 'hono'
import {
  getActionModifyEbsDefaultKmsKeyIdHandler,
  postActionModifyEbsDefaultKmsKeyIdHandler,
} from '../routes'

export const actionModifyEbsDefaultKmsKeyIdHandler = new Hono()
  .get(
    '/#Action=ModifyEbsDefaultKmsKeyId',
    getActionModifyEbsDefaultKmsKeyIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyEbsDefaultKmsKeyId',
    postActionModifyEbsDefaultKmsKeyIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
