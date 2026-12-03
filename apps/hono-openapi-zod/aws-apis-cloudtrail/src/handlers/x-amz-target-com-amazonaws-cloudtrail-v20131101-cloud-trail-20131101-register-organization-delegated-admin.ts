import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ConflictExceptionSchema,
  InvalidParameterExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  AccountNotFoundExceptionSchema,
  NotOrganizationManagementAccountExceptionSchema,
  RegisterOrganizationDelegatedAdminResponseSchema,
  RegisterOrganizationDelegatedAdminRequestSchema,
  AccountRegisteredExceptionSchema,
  CannotDelegateManagementAccountExceptionSchema,
  DelegatedAdminAccountLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RegisterOrganizationDelegatedAdminHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
    describeRoute({
      operationId: 'RegisterOrganizationDelegatedAdmin',
      description:
        'Registers an organization’s member account as the CloudTrail delegated administrator.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(RegisterOrganizationDelegatedAdminResponseSchema),
            },
          },
        },
        '480': {
          description: 'AccountRegisteredException',
          content: { 'application/json': { schema: resolver(AccountRegisteredExceptionSchema) } },
        },
        '481': {
          description: 'AccountNotFoundException',
          content: { 'application/json': { schema: resolver(AccountNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(InsufficientDependencyServiceAccessPermissionExceptionSchema),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'CannotDelegateManagementAccountException',
          content: {
            'application/json': {
              schema: resolver(CannotDelegateManagementAccountExceptionSchema),
            },
          },
        },
        '485': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': { schema: resolver(CloudTrailAccessNotEnabledExceptionSchema) },
          },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '487': {
          description: 'DelegatedAdminAccountLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(DelegatedAdminAccountLimitExceededExceptionSchema),
            },
          },
        },
        '488': {
          description: 'NotOrganizationManagementAccountException',
          content: {
            'application/json': {
              schema: resolver(NotOrganizationManagementAccountExceptionSchema),
            },
          },
        },
        '489': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(OrganizationNotInAllFeaturesModeExceptionSchema),
            },
          },
        },
        '490': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': { schema: resolver(OrganizationsNotInUseExceptionSchema) },
          },
        },
        '491': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '492': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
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
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
        ),
      }),
    ),
    validator('json', RegisterOrganizationDelegatedAdminRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
