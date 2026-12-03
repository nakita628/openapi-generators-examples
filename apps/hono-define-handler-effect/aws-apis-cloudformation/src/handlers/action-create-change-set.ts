import { Hono } from 'hono'
import { getActionCreateChangeSetHandler, postActionCreateChangeSetHandler } from '../routes'

export const actionCreateChangeSetHandler = new Hono()
  .get(
    '/#Action=CreateChangeSet',
    getActionCreateChangeSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateChangeSet',
    postActionCreateChangeSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
