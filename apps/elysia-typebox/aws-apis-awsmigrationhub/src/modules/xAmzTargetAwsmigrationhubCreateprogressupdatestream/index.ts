import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateProgressUpdateStreamRequestSchema,
  CreateProgressUpdateStreamResultSchema,
  DryRunSchema,
  DryRunOperationSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  ProgressUpdateStreamSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedOperationSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubCreateprogressupdatestreamModel } from './model'

export const xAmzTargetAwsmigrationhubCreateprogressupdatestream = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateProgressUpdateStreamRequest: CreateProgressUpdateStreamRequestSchema,
    CreateProgressUpdateStreamResult: CreateProgressUpdateStreamResultSchema,
    DryRun: DryRunSchema,
    DryRunOperation: DryRunOperationSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ProgressUpdateStream: ProgressUpdateStreamSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedOperation: UnauthorizedOperationSchema,
  })
  .post('/#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsmigrationhubCreateprogressupdatestreamModel.CreateProgressUpdateStreamHeaders,
    body: 'CreateProgressUpdateStreamRequest',
    response: {
      200: 'CreateProgressUpdateStreamResult',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServerError',
      483: 'ServiceUnavailableException',
      484: 'DryRunOperation',
      485: 'UnauthorizedOperation',
      486: 'InvalidInputException',
      487: 'HomeRegionNotSetException',
    },
    detail: {
      tags: [],
      description:
        'Creates a progress update stream which is an AWS resource used for access control as well as a namespace for migration task names that is implicitly linked to your AWS account. It must uniquely identify the migration tool as it is used for all updates made by the tool; however, it does not need to be unique for each AWS account because it is scoped to the AWS account.',
      operationId: 'CreateProgressUpdateStream',
    },
  })
