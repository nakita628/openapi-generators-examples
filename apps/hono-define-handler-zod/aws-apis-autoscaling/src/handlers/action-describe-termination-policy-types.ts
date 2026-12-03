import { Hono } from 'hono'
import {
  getActionDescribeTerminationPolicyTypesHandler,
  postActionDescribeTerminationPolicyTypesHandler,
} from '../routes'

export const actionDescribeTerminationPolicyTypesHandler = new Hono()
  .get(
    '/#Action=DescribeTerminationPolicyTypes',
    getActionDescribeTerminationPolicyTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTerminationPolicyTypes',
    postActionDescribeTerminationPolicyTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
