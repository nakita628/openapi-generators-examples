import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateModelVersionRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateModelVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersion',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateModelVersion'",
    }),
  ),
  sValidator('json', UpdateModelVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
