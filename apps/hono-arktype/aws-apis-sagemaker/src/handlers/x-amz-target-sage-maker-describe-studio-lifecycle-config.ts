import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeStudioLifecycleConfigRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeStudioLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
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
      'x-amz-target': "'SageMaker.DescribeStudioLifecycleConfig'",
    }),
  ),
  sValidator('json', DescribeStudioLifecycleConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
