import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetBlueprintRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetBlueprintHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetBlueprint',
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
      'x-amz-target': "'AWSGlue.GetBlueprint'",
    }),
  ),
  sValidator('json', GetBlueprintRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
