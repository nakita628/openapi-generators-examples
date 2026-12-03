import { Hono } from 'hono'
import {
  getActionDecreaseReplicaCountHandler,
  postActionDecreaseReplicaCountHandler,
} from '../routes'

export const actionDecreaseReplicaCountHandler = new Hono()
  .get(
    '/#Action=DecreaseReplicaCount',
    getActionDecreaseReplicaCountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DecreaseReplicaCount',
    postActionDecreaseReplicaCountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
