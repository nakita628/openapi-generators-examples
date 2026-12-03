import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociatePersonasToEntitiesRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceAssociatePersonasToEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities',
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
      'x-amz-target': "'AWSKendraFrontendService.AssociatePersonasToEntities'",
    }),
  ),
  sValidator('json', AssociatePersonasToEntitiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
