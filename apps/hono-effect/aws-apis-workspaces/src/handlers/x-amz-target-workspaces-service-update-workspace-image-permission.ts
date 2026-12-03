import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateWorkspaceImagePermissionRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission',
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
        'x-amz-target': Schema.Literal('WorkspacesService.UpdateWorkspaceImagePermission'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(UpdateWorkspaceImagePermissionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
