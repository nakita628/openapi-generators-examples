import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartFHIRImportJobRequestSchema } from '../components'

export const xAmzTargetHealthLakeStartFhirImportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.StartFHIRImportJob',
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
      'x-amz-target': "'HealthLake.StartFHIRImportJob'",
    }),
  ),
  sValidator('json', StartFHIRImportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
