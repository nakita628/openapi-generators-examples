import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeAffectedEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities',
  postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
