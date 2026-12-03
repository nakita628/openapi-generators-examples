import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateDiscoveredResourceRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubDisassociateDiscoveredResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource',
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
      'x-amz-target': "'AWSMigrationHub.DisassociateDiscoveredResource'",
    }),
  ),
  sValidator('json', DisassociateDiscoveredResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
