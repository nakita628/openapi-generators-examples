import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StopSnomedctInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob',
  postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
