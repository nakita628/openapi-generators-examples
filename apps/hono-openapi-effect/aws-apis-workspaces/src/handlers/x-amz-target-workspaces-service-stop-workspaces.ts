import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StopWorkspacesResultSchema, StopWorkspacesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceStopWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.StopWorkspaces',
  describeRoute({
    operationId: 'StopWorkspaces',
    description:
      '<p> Stops the specified WorkSpaces.</p> <p>You cannot stop a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>AVAILABLE</code>, <code>IMPAIRED</code>, <code>UNHEALTHY</code>, or <code>ERROR</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StopWorkspacesResultSchema)),
          },
        },
      },
    },
  }),
  validator(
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
  validator('json', Schema.toStandardSchemaV1(StopWorkspacesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
