import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidNextTokenExceptionSchema,
  ListApplicationsOutputSchema,
  ListApplicationsInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListApplications',
  describeRoute({
    operationId: 'ListApplications',
    description:
      'Lists the applications registered with the IAM user or Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListApplicationsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
  ),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.ListApplications'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListApplicationsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
