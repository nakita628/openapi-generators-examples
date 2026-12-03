import { Hono } from 'hono'
import {
  getAddressesHandler,
  postAddressesHandler,
  postAddressesActionsValidateHandler,
  getAddressesIdHandler,
  deleteAddressesIdHandler,
} from '../routes'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    getAddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/addresses',
    postAddressesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/addresses/actions/validate',
    postAddressesActionsValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:id',
    getAddressesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/addresses/:id',
    deleteAddressesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
