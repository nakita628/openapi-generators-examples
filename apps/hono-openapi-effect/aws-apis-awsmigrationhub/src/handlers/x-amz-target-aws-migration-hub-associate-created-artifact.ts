import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AssociateCreatedArtifactResultSchema,
  AssociateCreatedArtifactRequestSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerErrorSchema,
  ServiceUnavailableExceptionSchema,
  DryRunOperationSchema,
  UnauthorizedOperationSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  HomeRegionNotSetExceptionSchema,
} from '../components'

export const xAmzTargetAwsMigrationHubAssociateCreatedArtifactHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact',
  describeRoute({
    operationId: 'AssociateCreatedArtifact',
    description:
      "<p>Associates a created artifact of an AWS cloud resource, the target receiving the migration, with the migration task performed by a migration tool. This API has the following traits:</p> <ul> <li> <p>Migration tools can call the <code>AssociateCreatedArtifact</code> operation to indicate which AWS artifact is associated with a migration task.</p> </li> <li> <p>The created artifact name must be provided in ARN (Amazon Resource Name) format which will contain information about type and region; for example: <code>arn:aws:ec2:us-east-1:488216288981:image/ami-6d0ba87b</code>.</p> </li> <li> <p>Examples of the AWS resource behind the created artifact are, AMI's, EC2 instance, or DMS endpoint, etc.</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociateCreatedArtifactResultSchema)),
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
      '481': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DryRunOperation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DryRunOperationSchema)),
          },
        },
      },
      '485': {
        description: 'UnauthorizedOperation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'HomeRegionNotSetException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HomeRegionNotSetExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSMigrationHub.AssociateCreatedArtifact'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateCreatedArtifactRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
