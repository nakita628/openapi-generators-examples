import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030ListRxNormInferenceJobsHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs',
  postXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
