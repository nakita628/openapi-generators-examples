import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeConfigRulesHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeConfigRulesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConfigRules',
  postXAmzTargetStarlingDoveServiceDescribeConfigRulesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
