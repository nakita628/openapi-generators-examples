import { Hono } from 'hono'
import {
  getActionDescribeOrganizationsAccessHandler,
  postActionDescribeOrganizationsAccessHandler,
} from '../routes'

export const actionDescribeOrganizationsAccessHandler = new Hono()
  .get(
    '/#Action=DescribeOrganizationsAccess',
    getActionDescribeOrganizationsAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeOrganizationsAccess',
    postActionDescribeOrganizationsAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
