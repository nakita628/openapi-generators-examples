import { Hono } from 'hono'
import {
  getContactAddressImportIndexHandler,
  postContactAddressImportIndexHandler,
  getContactAddressImportIdIndexHandler,
} from '../routes'

export const contactAddressImportHandler = new Hono()
  .get(
    '/contact_address_import/',
    getContactAddressImportIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact_address_import/',
    postContactAddressImportIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contact_address_import/:id/',
    getContactAddressImportIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
