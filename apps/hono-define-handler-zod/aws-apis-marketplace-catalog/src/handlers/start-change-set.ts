import { Hono } from 'hono'
import { postStartChangeSetHandler } from '../routes'

export const startChangeSetHandler = new Hono().post(
  '/StartChangeSet',
  postStartChangeSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
