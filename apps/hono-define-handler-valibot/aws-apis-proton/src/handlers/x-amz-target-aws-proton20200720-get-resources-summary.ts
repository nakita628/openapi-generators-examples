import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetResourcesSummaryHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetResourcesSummaryHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetResourcesSummary',
  postXAmzTargetAwsProton20200720GetResourcesSummaryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
