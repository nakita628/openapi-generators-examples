import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030ListPHIDetectionJobsHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030ListPhiDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs',
  postXAmzTargetComprehendMedical20181030ListPHIDetectionJobsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
