import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030ListSnomedctInferenceJobsHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs',
  postXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
