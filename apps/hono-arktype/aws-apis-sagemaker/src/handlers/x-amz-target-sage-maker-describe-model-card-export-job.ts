import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeModelCardExportJobRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeModelCardExportJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelCardExportJob',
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
      'x-amz-target': "'SageMaker.DescribeModelCardExportJob'",
    }),
  ),
  sValidator('json', DescribeModelCardExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
