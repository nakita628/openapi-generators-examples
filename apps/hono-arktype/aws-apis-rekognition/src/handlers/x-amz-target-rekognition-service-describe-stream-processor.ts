import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeStreamProcessorRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceDescribeStreamProcessorHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DescribeStreamProcessor',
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
      'x-amz-target': "'RekognitionService.DescribeStreamProcessor'",
    }),
  ),
  sValidator('json', DescribeStreamProcessorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
