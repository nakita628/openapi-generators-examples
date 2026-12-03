import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StopPHIDetectionJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StopPhiDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob',
  postXAmzTargetComprehendMedical20181030StopPHIDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
