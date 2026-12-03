import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeDocumentClassifierRequestSchema } from '../components'

export const xAmzTargetComprehend20171127DescribeDocumentClassifierHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeDocumentClassifier',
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
      'x-amz-target': "'Comprehend_20171127.DescribeDocumentClassifier'",
    }),
  ),
  sValidator('json', DescribeDocumentClassifierRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
