import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateRegistryInputSchema } from '../components'

export const xAmzTargetAwsGlueUpdateRegistryHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateRegistry',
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
      'x-amz-target': "'AWSGlue.UpdateRegistry'",
    }),
  ),
  sValidator('json', UpdateRegistryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
