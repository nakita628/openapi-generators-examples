import { Hono } from 'hono'
import { postAcceptanceRequestedHandler } from '../routes'

export const acceptanceRequestedHandler = new Hono().post(
  '/acceptance-requested',
  postAcceptanceRequestedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
