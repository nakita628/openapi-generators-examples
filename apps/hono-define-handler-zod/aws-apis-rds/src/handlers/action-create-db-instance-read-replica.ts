import { Hono } from 'hono'
import {
  getActionCreateDBInstanceReadReplicaHandler,
  postActionCreateDBInstanceReadReplicaHandler,
} from '../routes'

export const actionCreateDbInstanceReadReplicaHandler = new Hono()
  .get(
    '/#Action=CreateDBInstanceReadReplica',
    getActionCreateDBInstanceReadReplicaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBInstanceReadReplica',
    postActionCreateDBInstanceReadReplicaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
