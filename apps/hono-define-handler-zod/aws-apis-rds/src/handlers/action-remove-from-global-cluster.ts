import { Hono } from 'hono'
import {
  getActionRemoveFromGlobalClusterHandler,
  postActionRemoveFromGlobalClusterHandler,
} from '../routes'

export const actionRemoveFromGlobalClusterHandler = new Hono()
  .get(
    '/#Action=RemoveFromGlobalCluster',
    getActionRemoveFromGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveFromGlobalCluster',
    postActionRemoveFromGlobalClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
