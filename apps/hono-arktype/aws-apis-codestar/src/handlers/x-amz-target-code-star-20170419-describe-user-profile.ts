import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeUserProfileRequestSchema } from '../components'

export const xAmzTargetCodeStar20170419DescribeUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DescribeUserProfile',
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
      'x-amz-target': "'CodeStar_20170419.DescribeUserProfile'",
    }),
  ),
  sValidator('json', DescribeUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
