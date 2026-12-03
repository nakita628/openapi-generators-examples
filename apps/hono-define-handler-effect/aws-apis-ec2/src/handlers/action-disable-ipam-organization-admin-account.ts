import { Hono } from 'hono'
import {
  getActionDisableIpamOrganizationAdminAccountHandler,
  postActionDisableIpamOrganizationAdminAccountHandler,
} from '../routes'

export const actionDisableIpamOrganizationAdminAccountHandler = new Hono()
  .get(
    '/#Action=DisableIpamOrganizationAdminAccount',
    getActionDisableIpamOrganizationAdminAccountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableIpamOrganizationAdminAccount',
    postActionDisableIpamOrganizationAdminAccountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
