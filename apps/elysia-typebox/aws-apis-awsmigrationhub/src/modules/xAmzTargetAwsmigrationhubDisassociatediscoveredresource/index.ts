import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConfigurationIdSchema,
  DisassociateDiscoveredResourceRequestSchema,
  DisassociateDiscoveredResourceResultSchema,
  DryRunSchema,
  DryRunOperationSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedOperationSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubDisassociatediscoveredresourceModel } from './model'

export const xAmzTargetAwsmigrationhubDisassociatediscoveredresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConfigurationId: ConfigurationIdSchema,
    DisassociateDiscoveredResourceRequest: DisassociateDiscoveredResourceRequestSchema,
    DisassociateDiscoveredResourceResult: DisassociateDiscoveredResourceResultSchema,
    DryRun: DryRunSchema,
    DryRunOperation: DryRunOperationSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MigrationTaskName: MigrationTaskNameSchema,
    ProgressUpdateStream: ProgressUpdateStreamSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedOperation: UnauthorizedOperationSchema,
  })
  .post(
    '/#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsmigrationhubDisassociatediscoveredresourceModel.DisassociateDiscoveredResourceHeaders,
      body: 'DisassociateDiscoveredResourceRequest',
      response: {
        200: 'DisassociateDiscoveredResourceResult',
        480: 'AccessDeniedException',
        481: 'ThrottlingException',
        482: 'InternalServerError',
        483: 'ServiceUnavailableException',
        484: 'DryRunOperation',
        485: 'UnauthorizedOperation',
        486: 'InvalidInputException',
        487: 'ResourceNotFoundException',
        488: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          'Disassociate an Application Discovery Service discovered resource from a migration task.',
        operationId: 'DisassociateDiscoveredResource',
      },
    },
  )
