import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  DescribeCrossAccountAccessRoleResponseSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeCrossAccountAccessRoleHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole',
  describeRoute({
    operationId: 'DescribeCrossAccountAccessRole',
    description: 'Describes the IAM role that enables Amazon Inspector to access your AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeCrossAccountAccessRoleResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'InternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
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
        'x-amz-target': Schema.Literal('InspectorService.DescribeCrossAccountAccessRole'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
