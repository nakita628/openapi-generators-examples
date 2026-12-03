import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeWorkspaceDirectoriesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
  ),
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
        'x-amz-target': Schema.Literal('WorkspacesService.DescribeWorkspaceDirectories'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeWorkspaceDirectoriesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
