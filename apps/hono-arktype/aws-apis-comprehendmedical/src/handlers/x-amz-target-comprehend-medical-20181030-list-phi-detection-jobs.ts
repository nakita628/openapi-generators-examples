import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListPHIDetectionJobsRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030ListPhiDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs',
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
      'x-amz-target': "'ComprehendMedical_20181030.ListPHIDetectionJobs'",
    }),
  ),
  sValidator('json', ListPHIDetectionJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
