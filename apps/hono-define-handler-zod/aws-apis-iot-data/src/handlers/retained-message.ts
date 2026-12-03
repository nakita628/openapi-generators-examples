import { Hono } from 'hono'
import { getRetainedMessageTopicHandler, getRetainedMessageHandler } from '../routes'

export const retainedMessageHandler = new Hono()
  .get(
    '/retainedMessage/:topic',
    getRetainedMessageTopicHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retainedMessage',
    getRetainedMessageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
