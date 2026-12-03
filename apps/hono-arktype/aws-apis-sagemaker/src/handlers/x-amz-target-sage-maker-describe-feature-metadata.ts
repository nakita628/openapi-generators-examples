import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeFeatureMetadataRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeFeatureMetadataHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeFeatureMetadata',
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
      'x-amz-target': "'SageMaker.DescribeFeatureMetadata'",
    }),
  ),
  sValidator('json', DescribeFeatureMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
