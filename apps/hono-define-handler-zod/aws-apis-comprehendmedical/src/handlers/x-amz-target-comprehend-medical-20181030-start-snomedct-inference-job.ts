import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StartSnomedctInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob',
  postXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
