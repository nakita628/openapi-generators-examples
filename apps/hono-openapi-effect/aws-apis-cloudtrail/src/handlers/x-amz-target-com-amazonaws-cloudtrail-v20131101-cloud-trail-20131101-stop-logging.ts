import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CloudTrailARNInvalidExceptionSchema,
  InvalidTrailNameExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  ConflictExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  TrailNotFoundExceptionSchema,
  InvalidHomeRegionExceptionSchema,
  StopLoggingResponseSchema,
  StopLoggingRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLoggingHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopLogging',
    describeRoute({
      operationId: 'StopLogging',
      description:
        'Suspends the recording of Amazon Web Services API calls and log file delivery for the specified trail. Under most circumstances, there is no need to use this action. You can update a trail without stopping it first. This action is the only way to stop recording. For a trail enabled in all regions, this operation must be called from the region in which the trail was created, or an <code>InvalidHomeRegionException</code> will occur. This operation cannot be called on the shadow trails (replicated trails in other regions) of a trail enabled in all regions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StopLoggingResponseSchema)),
            },
          },
        },
        '480': {
          description: 'TrailNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrailNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidTrailNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidTrailNameExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CloudTrailARNInvalidExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidHomeRegionException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidHomeRegionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema),
              ),
            },
          },
        },
        '489': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  InsufficientDependencyServiceAccessPermissionExceptionSchema,
                ),
              ),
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
          'x-amz-target': Schema.Literal(
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopLogging',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StopLoggingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
