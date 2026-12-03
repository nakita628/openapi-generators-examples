import { Hono } from 'hono'
import { getActionListTopicsHandler, postActionListTopicsHandler } from '../routes'

export const actionListTopicsHandler = new Hono()
  .get(
    '/#Action=ListTopics',
    getActionListTopicsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListTopics',
    postActionListTopicsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
