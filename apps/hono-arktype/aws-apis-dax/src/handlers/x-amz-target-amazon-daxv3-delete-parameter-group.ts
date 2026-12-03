import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteParameterGroupRequestSchema } from '../components'

export const xAmzTargetAmazonDaxv3DeleteParameterGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup',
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
      'x-amz-target': "'AmazonDAXV3.DeleteParameterGroup'",
    }),
  ),
  sValidator('json', DeleteParameterGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
