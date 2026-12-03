import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssociateDiscoveredResourceRequestSchema,
  AssociateDiscoveredResourceResultSchema,
  ConfigurationIdSchema,
  DiscoveredResourceSchema,
  DiscoveredResourceDescriptionSchema,
  DryRunSchema,
  DryRunOperationSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  MigrationTaskNameSchema,
  PolicyErrorExceptionSchema,
  ProgressUpdateStreamSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedOperationSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubAssociatediscoveredresourceModel } from './model'

export const xAmzTargetAwsmigrationhubAssociatediscoveredresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociateDiscoveredResourceRequest: AssociateDiscoveredResourceRequestSchema,
    AssociateDiscoveredResourceResult: AssociateDiscoveredResourceResultSchema,
    ConfigurationId: ConfigurationIdSchema,
    DiscoveredResource: DiscoveredResourceSchema,
    DiscoveredResourceDescription: DiscoveredResourceDescriptionSchema,
    DryRun: DryRunSchema,
    DryRunOperation: DryRunOperationSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MigrationTaskName: MigrationTaskNameSchema,
    PolicyErrorException: PolicyErrorExceptionSchema,
    ProgressUpdateStream: ProgressUpdateStreamSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedOperation: UnauthorizedOperationSchema,
  })
  .post('/#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsmigrationhubAssociatediscoveredresourceModel.AssociateDiscoveredResourceHeaders,
    body: 'AssociateDiscoveredResourceRequest',
    response: {
      200: 'AssociateDiscoveredResourceResult',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServerError',
      483: 'ServiceUnavailableException',
      484: 'DryRunOperation',
      485: 'UnauthorizedOperation',
      486: 'InvalidInputException',
      487: 'PolicyErrorException',
      488: 'ResourceNotFoundException',
      489: 'HomeRegionNotSetException',
    },
    detail: {
      tags: [],
      description:
        'Associates a discovered resource ID from Application Discovery Service with a migration task.',
      operationId: 'AssociateDiscoveredResource',
    },
  })
