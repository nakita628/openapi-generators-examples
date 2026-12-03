import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetRegistryInputSchema } from '../components'

export const xAmzTargetAwsGlueGetRegistryHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetRegistry',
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
      'x-amz-target': "'AWSGlue.GetRegistry'",
    }),
  ),
  sValidator('json', GetRegistryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
