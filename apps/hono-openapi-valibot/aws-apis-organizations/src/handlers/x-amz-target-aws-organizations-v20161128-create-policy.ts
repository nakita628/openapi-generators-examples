import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  CreatePolicyResponseSchema,
  CreatePolicyRequestSchema,
  DuplicatePolicyExceptionSchema,
  MalformedPolicyDocumentExceptionSchema,
  PolicyTypeNotAvailableForOrganizationExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128CreatePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy',
  describeRoute({
    operationId: 'CreatePolicy',
    description:
      '<p>Creates a policy of a specified type that you can attach to a root, an organizational unit (OU), or an individual Amazon Web Services account.</p> <p>For more information about policies and their use, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies.html">Managing Organization Policies</a>.</p> <p>If the request includes tags, then the requester must have the <code>organizations:TagResource</code> permission.</p> <p>This operation can be called only from the organization\'s management account.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreatePolicyResponseSchema) } },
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
        description: 'PolicyTypeNotAvailableForOrganizationException',
        content: {
          'application/json': {
            schema: resolver(PolicyTypeNotAvailableForOrganizationExceptionSchema),
          },
        },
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
      'x-amz-target': v.literal('AWSOrganizationsV20161128.CreatePolicy'),
    }),
  ),
  validator('json', CreatePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
