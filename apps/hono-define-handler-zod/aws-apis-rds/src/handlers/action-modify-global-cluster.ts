import { Hono } from 'hono'
import {
  getActionModifyGlobalClusterHandler,
  postActionModifyGlobalClusterHandler,
} from '../routes'

export const actionModifyGlobalClusterHandler = new Hono()
  .get(
    '/#Action=ModifyGlobalCluster',
    getActionModifyGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyGlobalCluster',
    postActionModifyGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
