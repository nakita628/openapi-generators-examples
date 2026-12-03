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
  PolicyNotFoundExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  PolicyChangesInProgressExceptionSchema,
  DuplicatePolicyExceptionSchema,
  MalformedPolicyDocumentExceptionSchema,
  UpdatePolicyResponseSchema,
  UpdatePolicyRequestSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128UpdatePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy',
  describeRoute({
    operationId: 'UpdatePolicy',
    description:
      "<p>Updates an existing policy with a new name, description, or content. If you don't supply any parameter, that value remains unchanged. You can't change a policy's type.</p> <p>This operation can be called only from the organization's management account.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdatePolicyResponseSchema) } },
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
        description: 'DuplicatePolicyException',
        content: { 'application/json': { schema: resolver(DuplicatePolicyExceptionSchema) } },
      },
      '485': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '486': {
        description: 'MalformedPolicyDocumentException',
        content: {
          'application/json': { schema: resolver(MalformedPolicyDocumentExceptionSchema) },
        },
      },
      '487': {
        description: 'PolicyNotFoundException',
        content: { 'application/json': { schema: resolver(PolicyNotFoundExceptionSchema) } },
      },
      '488': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '489': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '490': {
        description: 'UnsupportedAPIEndpointException',
        content: {
          'application/json': { schema: resolver(UnsupportedAPIEndpointExceptionSchema) },
        },
      },
      '491': {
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
      'x-amz-target': z.literal('AWSOrganizationsV20161128.UpdatePolicy'),
    }),
  ),
  validator('json', UpdatePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
