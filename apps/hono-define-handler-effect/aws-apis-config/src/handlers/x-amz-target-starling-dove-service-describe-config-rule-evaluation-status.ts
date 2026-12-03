import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus',
    postXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
