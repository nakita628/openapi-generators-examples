import { Hono } from 'hono'
import {
  getActionModifyReservedInstancesHandler,
  postActionModifyReservedInstancesHandler,
} from '../routes'

export const actionModifyReservedInstancesHandler = new Hono()
  .get(
    '/#Action=ModifyReservedInstances',
    getActionModifyReservedInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyReservedInstances',
    postActionModifyReservedInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
