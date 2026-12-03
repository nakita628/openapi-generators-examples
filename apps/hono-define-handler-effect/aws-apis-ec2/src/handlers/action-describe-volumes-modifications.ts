import { Hono } from 'hono'
import {
  getActionDescribeVolumesModificationsHandler,
  postActionDescribeVolumesModificationsHandler,
} from '../routes'

export const actionDescribeVolumesModificationsHandler = new Hono()
  .get(
    '/#Action=DescribeVolumesModifications',
    getActionDescribeVolumesModificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVolumesModifications',
    postActionDescribeVolumesModificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
