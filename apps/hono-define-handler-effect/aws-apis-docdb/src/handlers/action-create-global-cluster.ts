import { Hono } from 'hono'
import {
  getActionCreateGlobalClusterHandler,
  postActionCreateGlobalClusterHandler,
} from '../routes'

export const actionCreateGlobalClusterHandler = new Hono()
  .get(
    '/#Action=CreateGlobalCluster',
    getActionCreateGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateGlobalCluster',
    postActionCreateGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
