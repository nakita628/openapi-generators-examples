import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses',
    postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
