import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StopWorkspacesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceStopWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.StopWorkspaces',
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
        'x-amz-target': Schema.Literal('WorkspacesService.StopWorkspaces'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(StopWorkspacesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
