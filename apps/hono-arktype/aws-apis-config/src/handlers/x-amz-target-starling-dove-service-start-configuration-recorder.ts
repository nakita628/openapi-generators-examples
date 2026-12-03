import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartConfigurationRecorderRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceStartConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder',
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
      'x-amz-target': "'StarlingDoveService.StartConfigurationRecorder'",
    }),
  ),
  sValidator('json', StartConfigurationRecorderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
