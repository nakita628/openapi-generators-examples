import { Hono } from 'hono'
import { getAvailablePhoneNumberBlocksHandler } from '../routes'

export const availablePhoneNumberBlocksHandler = new Hono().get(
  '/available_phone_number_blocks',
  getAvailablePhoneNumberBlocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
