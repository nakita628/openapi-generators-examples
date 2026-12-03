import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateObservabilityConfigurationRequestSchema } from '../components'

export const xAmzTargetAppRunnerCreateObservabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateObservabilityConfiguration',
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
      'x-amz-target': "'AppRunner.CreateObservabilityConfiguration'",
    }),
  ),
  sValidator('json', CreateObservabilityConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
