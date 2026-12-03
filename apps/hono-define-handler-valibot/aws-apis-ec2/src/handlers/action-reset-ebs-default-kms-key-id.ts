import { Hono } from 'hono'
import {
  getActionResetEbsDefaultKmsKeyIdHandler,
  postActionResetEbsDefaultKmsKeyIdHandler,
} from '../routes'

export const actionResetEbsDefaultKmsKeyIdHandler = new Hono()
  .get(
    '/#Action=ResetEbsDefaultKmsKeyId',
    getActionResetEbsDefaultKmsKeyIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetEbsDefaultKmsKeyId',
    postActionResetEbsDefaultKmsKeyIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
