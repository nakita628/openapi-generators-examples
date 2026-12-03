import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeFHIRExportJobRequestSchema } from '../components'

export const xAmzTargetHealthLakeDescribeFhirExportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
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
      'x-amz-target': "'HealthLake.DescribeFHIRExportJob'",
    }),
  ),
  sValidator('json', DescribeFHIRExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
