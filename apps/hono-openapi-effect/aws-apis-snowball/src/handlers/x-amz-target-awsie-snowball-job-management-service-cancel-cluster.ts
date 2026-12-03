import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CancelClusterResultSchema,
  CancelClusterRequestSchema,
  KMSRequestFailedExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCancelClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
  describeRoute({
    operationId: 'CancelCluster',
    description:
      "Cancels a cluster job. You can only cancel a cluster job while it's in the <code>AwaitingQuorum</code> status. You'll have at least an hour after creating a cluster job to cancel it.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CancelClusterResultSchema)),
          },
        },
      },
      '480': {
        description: 'KMSRequestFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSRequestFailedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidJobStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidJobStateExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSIESnowballJobManagementService.CancelCluster'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CancelClusterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
