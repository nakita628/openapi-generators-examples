import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateModelRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeCreateModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModel',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.CreateModel'",
    }),
  ),
  sValidator('json', CreateModelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
