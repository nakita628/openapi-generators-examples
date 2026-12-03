import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DryRunSchema,
  DryRunOperationSchema,
  HomeRegionNotSetExceptionSchema,
  ImportMigrationTaskRequestSchema,
  ImportMigrationTaskResultSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedOperationSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubImportmigrationtaskModel } from './model'

export const xAmzTargetAwsmigrationhubImportmigrationtask = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DryRun: DryRunSchema,
    DryRunOperation: DryRunOperationSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    ImportMigrationTaskRequest: ImportMigrationTaskRequestSchema,
    ImportMigrationTaskResult: ImportMigrationTaskResultSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MigrationTaskName: MigrationTaskNameSchema,
    ProgressUpdateStream: ProgressUpdateStreamSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedOperation: UnauthorizedOperationSchema,
  })
  .post('/#X-Amz-Target=AWSMigrationHub.ImportMigrationTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsmigrationhubImportmigrationtaskModel.ImportMigrationTaskHeaders,
    body: 'ImportMigrationTaskRequest',
    response: {
      200: 'ImportMigrationTaskResult',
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
        '<p>Registers a new migration task which represents a server, database, etc., being migrated to AWS by a migration tool.</p> <p>This API is a prerequisite to calling the <code>NotifyMigrationTaskState</code> API as the migration tool must first register the migration task with Migration Hub.</p>',
      operationId: 'ImportMigrationTask',
    },
  })
