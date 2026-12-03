import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030DescribePHIDetectionJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030DescribePhiDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob',
  postXAmzTargetComprehendMedical20181030DescribePHIDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
