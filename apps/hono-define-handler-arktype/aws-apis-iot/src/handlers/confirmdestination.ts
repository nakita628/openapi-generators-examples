import { Hono } from 'hono'
import { getConfirmdestinationConfirmationTokenHandler } from '../routes'

export const confirmdestinationHandler = new Hono().get(
  '/confirmdestination/:confirmationToken',
  getConfirmdestinationConfirmationTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
