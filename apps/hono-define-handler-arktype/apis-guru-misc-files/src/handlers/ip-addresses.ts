import { Hono } from 'hono'
import {
  getIpAddressesHandler,
  getIpAddressesExavaultReservedHandler,
  getIpAddressesReservedHandler,
} from '../routes'

export const ipAddressesHandler = new Hono()
  .get(
    '/ip_addresses',
    getIpAddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ip_addresses/exavault-reserved',
    getIpAddressesExavaultReservedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ip_addresses/reserved',
    getIpAddressesReservedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
