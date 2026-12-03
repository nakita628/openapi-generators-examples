import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDataQualityResultRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetDataQualityResultHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataQualityResult',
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
      'x-amz-target': "'AWSGlue.GetDataQualityResult'",
    }),
  ),
  sValidator('json', GetDataQualityResultRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
