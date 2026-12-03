import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetParameterRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameter',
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
      'x-amz-target': "'AmazonSSM.GetParameter'",
    }),
  ),
  sValidator('json', GetParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
