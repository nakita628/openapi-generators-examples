import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeContinuousExportsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports',
    postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
