import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteLabelRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteLabelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteLabel',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteLabel'",
    }),
  ),
  sValidator('json', DeleteLabelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
