import { Hono } from 'hono'
import { getSendClientsMessageHandler, postSendClientsMessageHandler } from '../routes'

export const sendClientsMessageHandler = new Hono()
  .get(
    '/sendClientsMessage',
    getSendClientsMessageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sendClientsMessage',
    postSendClientsMessageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
