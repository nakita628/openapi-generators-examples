import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutEntityTypeRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadePutEntityTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutEntityType',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.PutEntityType'",
    }),
  ),
  sValidator('json', PutEntityTypeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
