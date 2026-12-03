import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  AccessDeniedForDependencyExceptionSchema,
  ConstraintViolationExceptionSchema,
  CreateOrganizationResponseSchema,
  CreateOrganizationRequestSchema,
  AlreadyInOrganizationExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128CreateOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization',
  describeRoute({
    operationId: 'CreateOrganization',
    description:
      '<p>Creates an Amazon Web Services organization. The account whose user is calling the <code>CreateOrganization</code> operation automatically becomes the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">management account</a> of the new organization.</p> <p>This operation must be called using credentials from the account that is to become the new organization\'s management account. The principal must also have the relevant IAM permissions.</p> <p>By default (or if you set the <code>FeatureSet</code> parameter to <code>ALL</code>), the new organization is created with all features enabled and service control policies automatically enabled in the root. If you instead choose to create the organization supporting only the consolidated billing features by setting the <code>FeatureSet</code> parameter to <code>CONSOLIDATED_BILLING"</code>, no policy types are enabled by default, and you can\'t use organization policies</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateOrganizationResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'AlreadyInOrganizationException',
        content: { 'application/json': { schema: resolver(AlreadyInOrganizationExceptionSchema) } },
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
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '486': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '487': {
        description: 'AccessDeniedForDependencyException',
        content: {
          'application/json': { schema: resolver(AccessDeniedForDependencyExceptionSchema) },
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
      'x-amz-target': z.literal('AWSOrganizationsV20161128.CreateOrganization'),
    }),
  ),
  validator('json', CreateOrganizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
