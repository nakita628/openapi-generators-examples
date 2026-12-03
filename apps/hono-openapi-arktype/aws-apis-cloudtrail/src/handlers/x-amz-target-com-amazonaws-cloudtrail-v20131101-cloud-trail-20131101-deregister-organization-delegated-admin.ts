import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ConflictExceptionSchema,
  InvalidParameterExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  DeregisterOrganizationDelegatedAdminResponseSchema,
  DeregisterOrganizationDelegatedAdminRequestSchema,
  AccountNotFoundExceptionSchema,
  AccountNotRegisteredExceptionSchema,
  NotOrganizationManagementAccountExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeregisterOrganizationDelegatedAdminHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeregisterOrganizationDelegatedAdmin',
    describeRoute({
      operationId: 'DeregisterOrganizationDelegatedAdmin',
      description:
        'Removes CloudTrail delegated administrator permissions from a member account in an organization.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DeregisterOrganizationDelegatedAdminResponseSchema),
            },
          },
        },
        '480': {
          description: 'AccountNotFoundException',
          content: { 'application/json': { schema: resolver(AccountNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'AccountNotRegisteredException',
          content: {
            'application/json': { schema: resolver(AccountNotRegisteredExceptionSchema) },
          },
        },
        '482': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': { schema: resolver(CloudTrailAccessNotEnabledExceptionSchema) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(InsufficientDependencyServiceAccessPermissionExceptionSchema),
            },
          },
        },
        '485': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '486': {
          description: 'NotOrganizationManagementAccountException',
          content: {
            'application/json': {
              schema: resolver(NotOrganizationManagementAccountExceptionSchema),
            },
          },
        },
        '487': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(OrganizationNotInAllFeaturesModeExceptionSchema),
            },
          },
        },
        '488': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': { schema: resolver(OrganizationsNotInUseExceptionSchema) },
          },
        },
        '489': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '490': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeregisterOrganizationDelegatedAdmin'",
      }),
    ),
    validator('json', DeregisterOrganizationDelegatedAdminRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
