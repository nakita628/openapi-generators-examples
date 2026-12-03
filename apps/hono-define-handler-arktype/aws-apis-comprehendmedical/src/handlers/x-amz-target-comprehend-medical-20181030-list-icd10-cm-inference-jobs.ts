import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030ListIcd10CmInferenceJobsHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs',
  postXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
