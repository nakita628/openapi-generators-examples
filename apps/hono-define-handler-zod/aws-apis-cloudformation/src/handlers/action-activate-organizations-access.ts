import { Hono } from 'hono'
import {
  getActionActivateOrganizationsAccessHandler,
  postActionActivateOrganizationsAccessHandler,
} from '../routes'

export const actionActivateOrganizationsAccessHandler = new Hono()
  .get(
    '/#Action=ActivateOrganizationsAccess',
    getActionActivateOrganizationsAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ActivateOrganizationsAccess',
    postActionActivateOrganizationsAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
