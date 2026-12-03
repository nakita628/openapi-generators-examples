import { Hono } from 'hono'
import {
  getActionFailoverGlobalClusterHandler,
  postActionFailoverGlobalClusterHandler,
} from '../routes'

export const actionFailoverGlobalClusterHandler = new Hono()
  .get(
    '/#Action=FailoverGlobalCluster',
    getActionFailoverGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=FailoverGlobalCluster',
    postActionFailoverGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
