import { Hono } from 'hono'
import {
  getActionIncreaseReplicaCountHandler,
  postActionIncreaseReplicaCountHandler,
} from '../routes'

export const actionIncreaseReplicaCountHandler = new Hono()
  .get(
    '/#Action=IncreaseReplicaCount',
    getActionIncreaseReplicaCountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=IncreaseReplicaCount',
    postActionIncreaseReplicaCountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
