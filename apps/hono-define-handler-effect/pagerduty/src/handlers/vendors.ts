import { Hono } from 'hono'
import { getVendorsHandler, getVendorsIdHandler } from '../routes'

export const vendorsHandler = new Hono()
  .get(
    '/vendors',
    getVendorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vendors/:id',
    getVendorsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
