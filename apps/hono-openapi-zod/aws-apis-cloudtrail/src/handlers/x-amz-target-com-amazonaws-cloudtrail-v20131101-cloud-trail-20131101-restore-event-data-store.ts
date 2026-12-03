import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EventDataStoreNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  EventDataStoreMaxLimitExceededExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  RestoreEventDataStoreResponseSchema,
  RestoreEventDataStoreRequestSchema,
  InvalidEventDataStoreStatusExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RestoreEventDataStoreHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RestoreEventDataStore',
    describeRoute({
      operationId: 'RestoreEventDataStore',
      description:
        'Restores a deleted event data store specified by <code>EventDataStore</code>, which accepts an event data store ARN. You can only restore a deleted event data store within the seven-day wait period after deletion. Restoring an event data store can take several minutes, depending on the size of the event data store.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(RestoreEventDataStoreResponseSchema) },
          },
        },
        '480': {
          description: 'EventDataStoreARNInvalidException',
          content: {
            'application/json': { schema: resolver(EventDataStoreARNInvalidExceptionSchema) },
          },
        },
        '481': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': { schema: resolver(EventDataStoreNotFoundExceptionSchema) },
          },
        },
        '482': {
          description: 'EventDataStoreMaxLimitExceededException',
          content: {
            'application/json': { schema: resolver(EventDataStoreMaxLimitExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidEventDataStoreStatusException',
          content: {
            'application/json': { schema: resolver(InvalidEventDataStoreStatusExceptionSchema) },
          },
        },
        '484': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '485': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '486': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '487': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': { schema: resolver(CloudTrailAccessNotEnabledExceptionSchema) },
          },
        },
        '488': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(InsufficientDependencyServiceAccessPermissionExceptionSchema),
            },
          },
        },
        '489': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': { schema: resolver(OrganizationsNotInUseExceptionSchema) },
          },
        },
        '490': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': { schema: resolver(NotOrganizationMasterAccountExceptionSchema) },
          },
        },
        '491': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
          },
        },
        '492': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(OrganizationNotInAllFeaturesModeExceptionSchema),
            },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RestoreEventDataStore',
        ),
      }),
    ),
    validator('json', RestoreEventDataStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
