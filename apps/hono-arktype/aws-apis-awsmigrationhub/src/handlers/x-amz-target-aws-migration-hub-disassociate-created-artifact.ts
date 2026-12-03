import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateCreatedArtifactRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubDisassociateCreatedArtifactHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact',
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
      'x-amz-target': "'AWSMigrationHub.DisassociateCreatedArtifact'",
    }),
  ),
  sValidator('json', DisassociateCreatedArtifactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
