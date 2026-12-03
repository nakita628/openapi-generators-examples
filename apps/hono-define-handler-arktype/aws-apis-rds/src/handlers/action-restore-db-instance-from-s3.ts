import { Hono } from 'hono'
import {
  getActionRestoreDBInstanceFromS3Handler,
  postActionRestoreDBInstanceFromS3Handler,
} from '../routes'

export const actionRestoreDbInstanceFromS3Handler = new Hono()
  .get(
    '/#Action=RestoreDBInstanceFromS3',
    getActionRestoreDBInstanceFromS3Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreDBInstanceFromS3',
    postActionRestoreDBInstanceFromS3Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
