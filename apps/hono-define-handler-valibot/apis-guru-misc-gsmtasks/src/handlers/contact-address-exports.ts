import { Hono } from 'hono'
import { getContactAddressExportsIndexHandler } from '../routes'

export const contactAddressExportsHandler = new Hono().get(
  '/contact_address_exports/',
  getContactAddressExportsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
