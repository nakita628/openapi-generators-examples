import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchCreateVariableRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeBatchCreateVariableHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.BatchCreateVariable',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.BatchCreateVariable'",
    }),
  ),
  sValidator('json', BatchCreateVariableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
