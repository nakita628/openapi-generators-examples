import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  KMSRequestFailedExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  InvalidInputCombinationExceptionSchema,
  Ec2RequestFailedExceptionSchema,
  ClusterLimitExceededExceptionSchema,
  UpdateJobResultSchema,
  UpdateJobRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
  describeRoute({
    operationId: 'UpdateJob',
    description:
      "While a job's <code>JobState</code> value is <code>New</code>, you can update some of the information associated with a job. Once the job changes to a different job state, usually within 60 minutes of the job being created, this action is no longer available.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateJobResultSchema)),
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
        description: 'ClusterLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClusterLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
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
        'x-amz-target': Schema.Literal('AWSIESnowballJobManagementService.UpdateJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
