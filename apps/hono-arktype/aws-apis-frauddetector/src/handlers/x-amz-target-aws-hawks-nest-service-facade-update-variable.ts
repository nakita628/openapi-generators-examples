import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateVariableRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateVariableHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateVariable',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateVariable'",
    }),
  ),
  sValidator('json', UpdateVariableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
