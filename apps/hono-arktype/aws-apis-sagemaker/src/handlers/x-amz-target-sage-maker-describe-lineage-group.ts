import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeLineageGroupRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeLineageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeLineageGroup',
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
      'x-amz-target': "'SageMaker.DescribeLineageGroup'",
    }),
  ),
  sValidator('json', DescribeLineageGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
