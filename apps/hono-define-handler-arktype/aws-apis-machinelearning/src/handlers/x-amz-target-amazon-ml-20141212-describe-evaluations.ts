import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DescribeEvaluationsHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DescribeEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DescribeEvaluations',
  postXAmzTargetAmazonML20141212DescribeEvaluationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
