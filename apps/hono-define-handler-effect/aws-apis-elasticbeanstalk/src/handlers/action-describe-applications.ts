import { Hono } from 'hono'
import {
  getActionDescribeApplicationsHandler,
  postActionDescribeApplicationsHandler,
} from '../routes'

export const actionDescribeApplicationsHandler = new Hono()
  .get(
    '/#Action=DescribeApplications',
    getActionDescribeApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeApplications',
    postActionDescribeApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
