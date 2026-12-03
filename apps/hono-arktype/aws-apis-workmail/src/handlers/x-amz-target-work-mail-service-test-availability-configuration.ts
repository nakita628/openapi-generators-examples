import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TestAvailabilityConfigurationRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceTestAvailabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration',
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
      'x-amz-target': "'WorkMailService.TestAvailabilityConfiguration'",
    }),
  ),
  sValidator('json', TestAvailabilityConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
