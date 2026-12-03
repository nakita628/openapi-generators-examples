import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteVariableRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteVariableHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteVariable',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteVariable'",
    }),
  ),
  sValidator('json', DeleteVariableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
