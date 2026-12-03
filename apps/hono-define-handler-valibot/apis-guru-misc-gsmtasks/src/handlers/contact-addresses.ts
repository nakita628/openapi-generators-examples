import { Hono } from 'hono'
import {
  getContactAddressesIndexHandler,
  postContactAddressesIndexHandler,
  getContactAddressesIdIndexHandler,
  putContactAddressesIdIndexHandler,
  patchContactAddressesIdIndexHandler,
} from '../routes'

export const contactAddressesHandler = new Hono()
  .get(
    '/contact_addresses/',
    getContactAddressesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact_addresses/',
    postContactAddressesIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contact_addresses/:id/',
    getContactAddressesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contact_addresses/:id/',
    putContactAddressesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/contact_addresses/:id/',
    patchContactAddressesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
