import { Hono } from 'hono'
import {
  getActionUpdateStackInstancesHandler,
  postActionUpdateStackInstancesHandler,
} from '../routes'

export const actionUpdateStackInstancesHandler = new Hono()
  .get(
    '/#Action=UpdateStackInstances',
    getActionUpdateStackInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateStackInstances',
    postActionUpdateStackInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
