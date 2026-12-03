import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  KMSRequestFailedExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  InvalidInputCombinationExceptionSchema,
  Ec2RequestFailedExceptionSchema,
  UpdateClusterResultSchema,
  UpdateClusterRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
  describeRoute({
    operationId: 'UpdateCluster',
    description:
      "While a cluster's <code>ClusterState</code> value is in the <code>AwaitingQuorum</code> state, you can update some of the information associated with a cluster. Once the cluster changes to a different job state, usually 60 minutes after the cluster being created, this action is no longer available.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateClusterResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceExceptionSchema)),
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
        description: 'KMSRequestFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSRequestFailedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidInputCombinationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputCombinationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'Ec2RequestFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Ec2RequestFailedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSIESnowballJobManagementService.UpdateCluster'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateClusterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
