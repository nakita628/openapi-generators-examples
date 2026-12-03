import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus',
    postXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
