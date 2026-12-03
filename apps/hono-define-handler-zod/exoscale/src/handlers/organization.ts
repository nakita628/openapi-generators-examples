import { Hono } from 'hono'
import { getOrganizationHandler } from '../routes'

export const organizationHandler = new Hono().get(
  '/organization',
  getOrganizationHandler(async (c) => { throw new Error('Not implemented') }),
)
