import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101GetDiscoverySummaryHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary',
  postXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
