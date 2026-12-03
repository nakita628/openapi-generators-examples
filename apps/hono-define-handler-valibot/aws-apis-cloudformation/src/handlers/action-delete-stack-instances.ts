import { Hono } from 'hono'
import {
  getActionDeleteStackInstancesHandler,
  postActionDeleteStackInstancesHandler,
} from '../routes'

export const actionDeleteStackInstancesHandler = new Hono()
  .get(
    '/#Action=DeleteStackInstances',
    getActionDeleteStackInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteStackInstances',
    postActionDeleteStackInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
