import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteActivationRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDeleteActivationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteActivation',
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
      'x-amz-target': "'AmazonSSM.DeleteActivation'",
    }),
  ),
  sValidator('json', DeleteActivationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
