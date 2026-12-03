import { Hono } from 'hono'
import { getEeLicenseHandler } from '../routes'

export const eeLicenseHandler = new Hono().get(
  '/ee_license',
  getEeLicenseHandler(async (c) => { throw new Error('Not implemented') }),
)
