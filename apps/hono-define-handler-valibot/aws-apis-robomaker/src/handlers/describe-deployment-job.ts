import { Hono } from 'hono'
import { postDescribeDeploymentJobHandler } from '../routes'

export const describeDeploymentJobHandler = new Hono().post(
  '/describeDeploymentJob',
  postDescribeDeploymentJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
