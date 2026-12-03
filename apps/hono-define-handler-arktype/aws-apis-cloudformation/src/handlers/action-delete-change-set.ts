import { Hono } from 'hono'
import { getActionDeleteChangeSetHandler, postActionDeleteChangeSetHandler } from '../routes'

export const actionDeleteChangeSetHandler = new Hono()
  .get(
    '/#Action=DeleteChangeSet',
    getActionDeleteChangeSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteChangeSet',
    postActionDeleteChangeSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
