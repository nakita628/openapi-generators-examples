import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules',
  postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
