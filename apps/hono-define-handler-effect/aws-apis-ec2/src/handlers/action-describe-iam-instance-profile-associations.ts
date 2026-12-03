import { Hono } from 'hono'
import {
  getActionDescribeIamInstanceProfileAssociationsHandler,
  postActionDescribeIamInstanceProfileAssociationsHandler,
} from '../routes'

export const actionDescribeIamInstanceProfileAssociationsHandler = new Hono()
  .get(
    '/#Action=DescribeIamInstanceProfileAssociations',
    getActionDescribeIamInstanceProfileAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIamInstanceProfileAssociations',
    postActionDescribeIamInstanceProfileAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
