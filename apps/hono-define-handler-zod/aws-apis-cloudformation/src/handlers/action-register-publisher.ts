import { Hono } from 'hono'
import { getActionRegisterPublisherHandler, postActionRegisterPublisherHandler } from '../routes'

export const actionRegisterPublisherHandler = new Hono()
  .get(
    '/#Action=RegisterPublisher',
    getActionRegisterPublisherHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RegisterPublisher',
    postActionRegisterPublisherHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
