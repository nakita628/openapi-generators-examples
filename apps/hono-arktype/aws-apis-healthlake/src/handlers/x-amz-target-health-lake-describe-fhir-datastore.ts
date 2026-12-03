import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeFHIRDatastoreRequestSchema } from '../components'

export const xAmzTargetHealthLakeDescribeFhirDatastoreHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.DescribeFHIRDatastore',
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
      'x-amz-target': "'HealthLake.DescribeFHIRDatastore'",
    }),
  ),
  sValidator('json', DescribeFHIRDatastoreRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
