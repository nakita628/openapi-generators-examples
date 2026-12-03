import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(StopLoggingResponseSchema) } },
        },
        '480': {
          description: 'TrailNotFoundException',
          content: { 'application/json': { schema: resolver(TrailNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidTrailNameException',
          content: { 'application/json': { schema: resolver(InvalidTrailNameExceptionSchema) } },
        },
        '482': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': { schema: resolver(CloudTrailARNInvalidExceptionSchema) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'InvalidHomeRegionException',
          content: { 'application/json': { schema: resolver(InvalidHomeRegionExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '486': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '487': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': { schema: resolver(NotOrganizationMasterAccountExceptionSchema) },
          },
        },
        '488': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
          },
        },
        '489': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(InsufficientDependencyServiceAccessPermissionExceptionSchema),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopLogging',
        ),
      }),
    ),
    validator('json', StopLoggingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
