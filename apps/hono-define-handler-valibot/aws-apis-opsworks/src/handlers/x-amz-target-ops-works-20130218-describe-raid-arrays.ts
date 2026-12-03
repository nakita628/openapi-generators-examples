import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeRaidArraysHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeRaidArraysHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays',
  postXAmzTargetOpsWorks20130218DescribeRaidArraysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
