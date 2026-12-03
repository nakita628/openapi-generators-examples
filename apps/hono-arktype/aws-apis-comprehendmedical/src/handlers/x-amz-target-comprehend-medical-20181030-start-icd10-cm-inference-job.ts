import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartICD10CMInferenceJobRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030StartIcd10CmInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob',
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
      'x-amz-target': "'ComprehendMedical_20181030.StartICD10CMInferenceJob'",
    }),
  ),
  sValidator('json', StartICD10CMInferenceJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
