import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteFHIRDatastoreRequestSchema } from '../components'

export const xAmzTargetHealthLakeDeleteFhirDatastoreHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.DeleteFHIRDatastore',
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
      'x-amz-target': "'HealthLake.DeleteFHIRDatastore'",
    }),
  ),
  sValidator('json', DeleteFHIRDatastoreRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
