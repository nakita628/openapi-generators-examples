import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule',
  postXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
