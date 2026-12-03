import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StopRxNormInferenceJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StopRxNormInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob',
  postXAmzTargetComprehendMedical20181030StopRxNormInferenceJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
