import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  KMSRequestFailedExceptionSchema,
  InvalidResourceExceptionSchema,
  CreateClusterResultSchema,
  CreateClusterRequestSchema,
  InvalidInputCombinationExceptionSchema,
  Ec2RequestFailedExceptionSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
  describeRoute({
    operationId: 'CreateCluster',
    description:
      'Creates an empty cluster. Each cluster supports five nodes. You use the <a>CreateJob</a> action separately to create the jobs for each of these nodes. The cluster does not ship until these five node jobs have been created.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateClusterResultSchema)),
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
        description: 'KMSRequestFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSRequestFailedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInputCombinationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputCombinationExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('AWSIESnowballJobManagementService.CreateCluster'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateClusterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
