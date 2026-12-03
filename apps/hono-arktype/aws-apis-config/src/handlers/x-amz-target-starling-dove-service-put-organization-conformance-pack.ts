import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutOrganizationConformancePackRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServicePutOrganizationConformancePackHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack',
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
      'x-amz-target': "'StarlingDoveService.PutOrganizationConformancePack'",
    }),
  ),
  sValidator('json', PutOrganizationConformancePackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
