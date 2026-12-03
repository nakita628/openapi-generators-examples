import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteParameterRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDeleteParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteParameter',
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
      'x-amz-target': "'AmazonSSM.DeleteParameter'",
    }),
  ),
  sValidator('json', DeleteParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
