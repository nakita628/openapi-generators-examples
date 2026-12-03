import { Hono } from 'hono'
import { getActionExecuteChangeSetHandler, postActionExecuteChangeSetHandler } from '../routes'

export const actionExecuteChangeSetHandler = new Hono()
  .get(
    '/#Action=ExecuteChangeSet',
    getActionExecuteChangeSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ExecuteChangeSet',
    postActionExecuteChangeSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
