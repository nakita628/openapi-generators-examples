import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
    postXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
