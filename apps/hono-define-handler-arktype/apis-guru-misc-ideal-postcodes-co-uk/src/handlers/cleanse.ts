import { Hono } from 'hono'
import { postCleanseAddressesHandler } from '../routes'

export const cleanseHandler = new Hono().post(
  '/cleanse/addresses',
  postCleanseAddressesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
