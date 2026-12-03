import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  PolicyTypeNotEnabledExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  PolicyChangesInProgressExceptionSchema,
  DisablePolicyTypeResponseSchema,
  DisablePolicyTypeRequestSchema,
  RootNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128DisablePolicyTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType',
  describeRoute({
    operationId: 'DisablePolicyType',
    description:
      '<p>Disables an organizational policy type in a root. A policy of a certain type can be attached to entities in a root only if that type is enabled in the root. After you perform this operation, you no longer can attach policies of the specified type to that root or to any organizational unit (OU) or account in that root. You can undo this by using the <a>EnablePolicyType</a> operation.</p> <p>This is an asynchronous request that Amazon Web Services performs in the background. If you disable a policy type for a root, it still appears enabled for the organization if <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features</a> are enabled for the organization. Amazon Web Services recommends that you first use <a>ListRoots</a> to see the status of policy types for a specified root, and then use this operation.</p> <p>This operation can be called only from the organization\'s management account.</p> <p> To view the status of available policy types in the organization, use <a>DescribeOrganization</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DisablePolicyTypeResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'AWSOrganizationsNotInUseException',
        content: {
          'application/json': { schema: resolver(AWSOrganizationsNotInUseExceptionSchema) },
        },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '483': {
        description: 'ConstraintViolationException',
        content: { 'application/json': { schema: resolver(ConstraintViolationExceptionSchema) } },
      },
      '484': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '485': {
        description: 'PolicyTypeNotEnabledException',
        content: { 'application/json': { schema: resolver(PolicyTypeNotEnabledExceptionSchema) } },
      },
      '486': {
        description: 'RootNotFoundException',
        content: { 'application/json': { schema: resolver(RootNotFoundExceptionSchema) } },
      },
      '487': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '488': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '489': {
        description: 'UnsupportedAPIEndpointException',
        content: {
          'application/json': { schema: resolver(UnsupportedAPIEndpointExceptionSchema) },
        },
      },
      '490': {
        description: 'PolicyChangesInProgressException',
        content: {
          'application/json': { schema: resolver(PolicyChangesInProgressExceptionSchema) },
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
      'x-amz-target': z.literal('AWSOrganizationsV20161128.DisablePolicyType'),
    }),
  ),
  validator('json', DisablePolicyTypeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
