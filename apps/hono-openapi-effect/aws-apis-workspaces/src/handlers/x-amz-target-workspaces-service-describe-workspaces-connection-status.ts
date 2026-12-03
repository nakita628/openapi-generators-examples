import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValuesExceptionSchema,
  DescribeWorkspacesConnectionStatusResultSchema,
  DescribeWorkspacesConnectionStatusRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
  describeRoute({
    operationId: 'DescribeWorkspacesConnectionStatus',
    description: 'Describes the connection status of the specified WorkSpaces.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeWorkspacesConnectionStatusResultSchema),
            ),
          },
        },
      },
      '480': {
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
        'x-amz-target': Schema.Literal('WorkspacesService.DescribeWorkspacesConnectionStatus'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeWorkspacesConnectionStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
