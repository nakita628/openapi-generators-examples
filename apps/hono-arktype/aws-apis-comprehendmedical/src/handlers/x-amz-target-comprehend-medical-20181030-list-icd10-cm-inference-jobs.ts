import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListICD10CMInferenceJobsRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030ListIcd10CmInferenceJobsHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.ListICD10CMInferenceJobs'",
    }),
  ),
  sValidator('json', ListICD10CMInferenceJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
