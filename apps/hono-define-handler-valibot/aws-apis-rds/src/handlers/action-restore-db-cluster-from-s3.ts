import { Hono } from 'hono'
import {
  getActionRestoreDBClusterFromS3Handler,
  postActionRestoreDBClusterFromS3Handler,
} from '../routes'

export const actionRestoreDbClusterFromS3Handler = new Hono()
  .get(
    '/#Action=RestoreDBClusterFromS3',
    getActionRestoreDBClusterFromS3Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreDBClusterFromS3',
    postActionRestoreDBClusterFromS3Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
