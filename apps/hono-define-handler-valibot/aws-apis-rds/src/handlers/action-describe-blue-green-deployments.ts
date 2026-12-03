import { Hono } from 'hono'
import {
  getActionDescribeBlueGreenDeploymentsHandler,
  postActionDescribeBlueGreenDeploymentsHandler,
} from '../routes'

export const actionDescribeBlueGreenDeploymentsHandler = new Hono()
  .get(
    '/#Action=DescribeBlueGreenDeployments',
    getActionDescribeBlueGreenDeploymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeBlueGreenDeployments',
    postActionDescribeBlueGreenDeploymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
