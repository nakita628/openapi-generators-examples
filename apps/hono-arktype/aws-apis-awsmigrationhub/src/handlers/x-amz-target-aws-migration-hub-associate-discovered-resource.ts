import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateDiscoveredResourceRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubAssociateDiscoveredResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource',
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
      'x-amz-target': "'AWSMigrationHub.AssociateDiscoveredResource'",
    }),
  ),
  sValidator('json', AssociateDiscoveredResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
