import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerErrorSchema,
  ServiceUnavailableExceptionSchema,
  DryRunOperationSchema,
  UnauthorizedOperationSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  AssociateDiscoveredResourceResultSchema,
  AssociateDiscoveredResourceRequestSchema,
  PolicyErrorExceptionSchema,
} from '../components'

export const xAmzTargetAwsMigrationHubAssociateDiscoveredResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource',
  describeRoute({
    operationId: 'AssociateDiscoveredResource',
    description:
      'Associates a discovered resource ID from Application Discovery Service with a migration task.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateDiscoveredResourceResultSchema) },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'DryRunOperation',
        content: { 'application/json': { schema: resolver(DryRunOperationSchema) } },
      },
      '485': {
        description: 'UnauthorizedOperation',
        content: { 'application/json': { schema: resolver(UnauthorizedOperationSchema) } },
      },
      '486': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '487': {
        description: 'PolicyErrorException',
        content: { 'application/json': { schema: resolver(PolicyErrorExceptionSchema) } },
      },
      '488': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '489': {
        description: 'HomeRegionNotSetException',
        content: { 'application/json': { schema: resolver(HomeRegionNotSetExceptionSchema) } },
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
      'x-amz-target': "'AWSMigrationHub.AssociateDiscoveredResource'",
    }),
  ),
  validator('json', AssociateDiscoveredResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
