import { Hono } from 'hono'
import {
  getActionModifyCurrentDBClusterCapacityHandler,
  postActionModifyCurrentDBClusterCapacityHandler,
} from '../routes'

export const actionModifyCurrentDbClusterCapacityHandler = new Hono()
  .get(
    '/#Action=ModifyCurrentDBClusterCapacity',
    getActionModifyCurrentDBClusterCapacityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyCurrentDBClusterCapacity',
    postActionModifyCurrentDBClusterCapacityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
