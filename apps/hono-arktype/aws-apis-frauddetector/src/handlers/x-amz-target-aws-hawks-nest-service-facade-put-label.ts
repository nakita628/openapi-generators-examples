import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutLabelRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadePutLabelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutLabel',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.PutLabel'",
    }),
  ),
  sValidator('json', PutLabelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
