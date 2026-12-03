import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartFHIRExportJobRequestSchema } from '../components'

export const xAmzTargetHealthLakeStartFhirExportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.StartFHIRExportJob',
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
      'x-amz-target': "'HealthLake.StartFHIRExportJob'",
    }),
  ),
  sValidator('json', StartFHIRExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
