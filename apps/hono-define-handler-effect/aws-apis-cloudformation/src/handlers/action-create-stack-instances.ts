import { Hono } from 'hono'
import {
  getActionCreateStackInstancesHandler,
  postActionCreateStackInstancesHandler,
} from '../routes'

export const actionCreateStackInstancesHandler = new Hono()
  .get(
    '/#Action=CreateStackInstances',
    getActionCreateStackInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateStackInstances',
    postActionCreateStackInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
