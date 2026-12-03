import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCapacityAssignmentConfigurationInputSchema } from '../components'

export const xAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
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
      'x-amz-target': "'AmazonAthena.GetCapacityAssignmentConfiguration'",
    }),
  ),
  sValidator('json', GetCapacityAssignmentConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
