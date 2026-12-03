import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteConfigurationRecorderRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDeleteConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder',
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
      'x-amz-target': "'StarlingDoveService.DeleteConfigurationRecorder'",
    }),
  ),
  sValidator('json', DeleteConfigurationRecorderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
