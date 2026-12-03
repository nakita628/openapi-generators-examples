import { Hono } from 'hono'
import {
  getActionDescribeInstanceCreditSpecificationsHandler,
  postActionDescribeInstanceCreditSpecificationsHandler,
} from '../routes'

export const actionDescribeInstanceCreditSpecificationsHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceCreditSpecifications',
    getActionDescribeInstanceCreditSpecificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstanceCreditSpecifications',
    postActionDescribeInstanceCreditSpecificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
