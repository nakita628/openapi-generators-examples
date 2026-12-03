import { Hono } from 'hono'
import {
  getActionGetEbsDefaultKmsKeyIdHandler,
  postActionGetEbsDefaultKmsKeyIdHandler,
} from '../routes'

export const actionGetEbsDefaultKmsKeyIdHandler = new Hono()
  .get(
    '/#Action=GetEbsDefaultKmsKeyId',
    getActionGetEbsDefaultKmsKeyIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetEbsDefaultKmsKeyId',
    postActionGetEbsDefaultKmsKeyIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
