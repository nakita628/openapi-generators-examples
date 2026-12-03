import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StartWorkspacesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceStartWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.StartWorkspaces',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('WorkspacesService.StartWorkspaces'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(StartWorkspacesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
