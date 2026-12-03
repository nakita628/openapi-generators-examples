import { Hono } from 'hono'
import {
  getAddressesHandler,
  postAddressesHandler,
  deleteAddressesAddressHandler,
  getAddressesAddressKeysHandler,
  postAddressesAddressKeysHandler,
  getAddressesAddressKeysKeyHandler,
  putAddressesAddressKeysKeyHandler,
  deleteAddressesAddressKeysKeyHandler,
} from '../routes'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    getAddressesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/addresses',
    postAddressesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/addresses/:address',
    deleteAddressesAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:address/keys',
    getAddressesAddressKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/addresses/:address/keys',
    postAddressesAddressKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:address/keys/:key',
    getAddressesAddressKeysKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/addresses/:address/keys/:key',
    putAddressesAddressKeysKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/addresses/:address/keys/:key',
    deleteAddressesAddressKeysKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
