import { Hono } from 'hono'
import { postCommunicationHandler } from '../routes'

export const communicationHandler = new Hono().post(
  '/communication',
  postCommunicationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
