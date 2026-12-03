import { Hono } from 'hono'
import {
  getActionListStackSetOperationsHandler,
  postActionListStackSetOperationsHandler,
} from '../routes'

export const actionListStackSetOperationsHandler = new Hono()
  .get(
    '/#Action=ListStackSetOperations',
    getActionListStackSetOperationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListStackSetOperations',
    postActionListStackSetOperationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
