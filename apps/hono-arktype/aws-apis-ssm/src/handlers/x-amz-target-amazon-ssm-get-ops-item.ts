import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetOpsItemRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetOpsItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetOpsItem',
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
      'x-amz-target': "'AmazonSSM.GetOpsItem'",
    }),
  ),
  sValidator('json', GetOpsItemRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
