import { Hono } from 'hono'
import { getBusinessNamesHandler } from '../routes'

export const businessNamesHandler = new Hono().get(
  '/business-names',
  getBusinessNamesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
