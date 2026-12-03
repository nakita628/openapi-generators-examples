import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidTagParameterExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  ConflictExceptionSchema,
  InvalidParameterExceptionSchema,
  CreateEventDataStoreResponseSchema,
  CreateEventDataStoreRequestSchema,
  EventDataStoreAlreadyExistsExceptionSchema,
  EventDataStoreMaxLimitExceededExceptionSchema,
  InvalidEventSelectorsExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  InvalidKmsKeyIdExceptionSchema,
  KmsKeyNotFoundExceptionSchema,
  KmsExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStoreHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateEventDataStore',
    describeRoute({
      operationId: 'CreateEventDataStore',
      description: 'Creates a new event data store.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateEventDataStoreResponseSchema) } },
        },
        '480': {
          description: 'EventDataStoreAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(EventDataStoreAlreadyExistsExceptionSchema) },
          },
        },
        '481': {
          description: 'EventDataStoreMaxLimitExceededException',
          content: {
            'application/json': { schema: resolver(EventDataStoreMaxLimitExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidEventSelectorsException',
          content: {
            'application/json': { schema: resolver(InvalidEventSelectorsExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'InvalidTagParameterException',
          content: { 'application/json': { schema: resolver(InvalidTagParameterExceptionSchema) } },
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
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '488': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientEncryptionPolicyExceptionSchema) },
          },
        },
        '489': {
          description: 'InvalidKmsKeyIdException',
          content: { 'application/json': { schema: resolver(InvalidKmsKeyIdExceptionSchema) } },
        },
        '490': {
          description: 'KmsKeyNotFoundException',
          content: { 'application/json': { schema: resolver(KmsKeyNotFoundExceptionSchema) } },
        },
        '491': {
          description: 'KmsException',
          content: { 'application/json': { schema: resolver(KmsExceptionSchema) } },
        },
        '492': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': { schema: resolver(CloudTrailAccessNotEnabledExceptionSchema) },
          },
        },
        '493': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(InsufficientDependencyServiceAccessPermissionExceptionSchema),
            },
          },
        },
        '494': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': { schema: resolver(NotOrganizationMasterAccountExceptionSchema) },
          },
        },
        '495': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': { schema: resolver(OrganizationsNotInUseExceptionSchema) },
          },
        },
        '496': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(OrganizationNotInAllFeaturesModeExceptionSchema),
            },
          },
        },
        '497': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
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
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateEventDataStore',
        ),
      }),
    ),
    validator('json', CreateEventDataStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
