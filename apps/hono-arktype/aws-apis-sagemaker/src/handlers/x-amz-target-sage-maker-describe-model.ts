import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeModelInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeModelHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModel',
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
      'x-amz-target': "'SageMaker.DescribeModel'",
    }),
  ),
  sValidator('json', DescribeModelInputSchema),
  (c) => { throw new Error('Not implemented') },
)
