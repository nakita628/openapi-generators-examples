import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StartRxNormInferenceJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StartRxNormInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob',
  postXAmzTargetComprehendMedical20181030StartRxNormInferenceJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
