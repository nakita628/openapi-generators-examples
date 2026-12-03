import { Hono } from 'hono'
import {
  getActionDeleteQueuedReservedInstancesHandler,
  postActionDeleteQueuedReservedInstancesHandler,
} from '../routes'

export const actionDeleteQueuedReservedInstancesHandler = new Hono()
  .get(
    '/#Action=DeleteQueuedReservedInstances',
    getActionDeleteQueuedReservedInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteQueuedReservedInstances',
    postActionDeleteQueuedReservedInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
