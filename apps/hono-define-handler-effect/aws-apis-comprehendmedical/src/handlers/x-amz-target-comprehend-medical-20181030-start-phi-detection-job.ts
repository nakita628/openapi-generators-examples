import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StartPHIDetectionJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StartPhiDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob',
  postXAmzTargetComprehendMedical20181030StartPHIDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
