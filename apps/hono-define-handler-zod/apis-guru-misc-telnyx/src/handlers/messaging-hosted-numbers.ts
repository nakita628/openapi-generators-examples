import { Hono } from 'hono'
import { deleteMessagingHostedNumbersIdHandler } from '../routes'

export const messagingHostedNumbersHandler = new Hono().delete(
  '/messaging_hosted_numbers/:id',
  deleteMessagingHostedNumbersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
