import { Hono } from 'hono'
import { getMeHandler, deleteMeVendorsVendorHandler } from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/vendors/:vendor',
    deleteMeVendorsVendorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
