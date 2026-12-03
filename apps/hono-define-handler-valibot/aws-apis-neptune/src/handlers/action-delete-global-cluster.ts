import { Hono } from 'hono'
import {
  getActionDeleteGlobalClusterHandler,
  postActionDeleteGlobalClusterHandler,
} from '../routes'

export const actionDeleteGlobalClusterHandler = new Hono()
  .get(
    '/#Action=DeleteGlobalCluster',
    getActionDeleteGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteGlobalCluster',
    postActionDeleteGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
