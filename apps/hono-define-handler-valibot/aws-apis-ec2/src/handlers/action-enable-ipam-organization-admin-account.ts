import { Hono } from 'hono'
import {
  getActionEnableIpamOrganizationAdminAccountHandler,
  postActionEnableIpamOrganizationAdminAccountHandler,
} from '../routes'

export const actionEnableIpamOrganizationAdminAccountHandler = new Hono()
  .get(
    '/#Action=EnableIpamOrganizationAdminAccount',
    getActionEnableIpamOrganizationAdminAccountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableIpamOrganizationAdminAccount',
    postActionEnableIpamOrganizationAdminAccountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
