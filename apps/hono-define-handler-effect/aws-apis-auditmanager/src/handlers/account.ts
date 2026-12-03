import { Hono } from 'hono'
import {
  postAccountDeregisterAccountHandler,
  postAccountDeregisterOrganizationAdminAccountHandler,
  getAccountStatusHandler,
  getAccountOrganizationAdminAccountHandler,
  postAccountRegisterAccountHandler,
  postAccountRegisterOrganizationAdminAccountHandler,
} from '../routes'

export const accountHandler = new Hono()
  .post(
    '/account/deregisterAccount',
    postAccountDeregisterAccountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/deregisterOrganizationAdminAccount',
    postAccountDeregisterOrganizationAdminAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/status',
    getAccountStatusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/organizationAdminAccount',
    getAccountOrganizationAdminAccountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/registerAccount',
    postAccountRegisterAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/registerOrganizationAdminAccount',
    postAccountRegisterOrganizationAdminAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
