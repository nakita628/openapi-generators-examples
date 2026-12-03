import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030StartIcd10CmInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob',
  postXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
