import { Hono } from 'hono'
import {
  getActionDescribeSecurityGroupReferencesHandler,
  postActionDescribeSecurityGroupReferencesHandler,
} from '../routes'

export const actionDescribeSecurityGroupReferencesHandler = new Hono()
  .get(
    '/#Action=DescribeSecurityGroupReferences',
    getActionDescribeSecurityGroupReferencesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSecurityGroupReferences',
    postActionDescribeSecurityGroupReferencesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
