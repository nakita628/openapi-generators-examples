import { Hono } from 'hono'
import {
  getActionDeactivateOrganizationsAccessHandler,
  postActionDeactivateOrganizationsAccessHandler,
} from '../routes'

export const actionDeactivateOrganizationsAccessHandler = new Hono()
  .get(
    '/#Action=DeactivateOrganizationsAccess',
    getActionDeactivateOrganizationsAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeactivateOrganizationsAccess',
    postActionDeactivateOrganizationsAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
