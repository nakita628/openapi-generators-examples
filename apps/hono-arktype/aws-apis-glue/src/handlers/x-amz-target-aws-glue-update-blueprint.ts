import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateBlueprintRequestSchema } from '../components'

export const xAmzTargetAwsGlueUpdateBlueprintHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateBlueprint',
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
      'x-amz-target': "'AWSGlue.UpdateBlueprint'",
    }),
  ),
  sValidator('json', UpdateBlueprintRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
