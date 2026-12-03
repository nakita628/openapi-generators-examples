import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  DescribeAccountResultSchema,
  DescribeAccountRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeAccountHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeAccount',
  describeRoute({
    operationId: 'DescribeAccount',
    description:
      'Retrieves a list that describes the configuration of Bring Your Own License (BYOL) for the specified account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeAccountResultSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkspacesService.DescribeAccount'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
