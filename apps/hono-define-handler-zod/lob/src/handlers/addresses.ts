import { Hono } from 'hono'
import {
  getAddressesHandler,
  postAddressesHandler,
  getAddressesAdrIdHandler,
  deleteAddressesAdrIdHandler,
} from '../routes'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    getAddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/addresses',
    postAddressesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:adr_id',
    getAddressesAdrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/addresses/:adr_id',
    deleteAddressesAdrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
