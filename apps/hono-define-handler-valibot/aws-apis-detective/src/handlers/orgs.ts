import { Hono } from 'hono'
import {
  postOrgsDescribeOrganizationConfigurationHandler,
  postOrgsDisableAdminAccountHandler,
  postOrgsEnableAdminAccountHandler,
  postOrgsAdminAccountslistHandler,
  postOrgsUpdateOrganizationConfigurationHandler,
} from '../routes'

export const orgsHandler = new Hono()
  .post(
    '/orgs/describeOrganizationConfiguration',
    postOrgsDescribeOrganizationConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/disableAdminAccount',
    postOrgsDisableAdminAccountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/enableAdminAccount',
    postOrgsEnableAdminAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/adminAccountslist',
    postOrgsAdminAccountslistHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/updateOrganizationConfiguration',
    postOrgsUpdateOrganizationConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
