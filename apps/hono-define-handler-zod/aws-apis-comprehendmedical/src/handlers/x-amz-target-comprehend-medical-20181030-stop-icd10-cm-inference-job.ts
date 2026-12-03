import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StopIcd10CmInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob',
  postXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
