import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValuesExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  CreateWorkspacesResultSchema,
  CreateWorkspacesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceCreateWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateWorkspaces',
  describeRoute({
    operationId: 'CreateWorkspaces',
    description:
      '<p>Creates one or more WorkSpaces.</p> <p>This operation is asynchronous and returns before the WorkSpaces are created.</p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateWorkspacesResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValuesExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkspacesService.CreateWorkspaces'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateWorkspacesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
