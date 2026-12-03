import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  DeleteEnvironmentRequestSchema,
  DeleteEnvironmentResultSchema,
  EnvironmentIdSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceDeleteenvironment = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteEnvironmentRequest: DeleteEnvironmentRequestSchema,
    DeleteEnvironmentResult: DeleteEnvironmentResultSchema,
    EnvironmentId: EnvironmentIdSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentModel.DeleteEnvironmentHeaders,
      body: 'DeleteEnvironmentRequest',
      response: {
        200: 'DeleteEnvironmentResult',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'NotFoundException',
        483: 'ForbiddenException',
        484: 'TooManyRequestsException',
        485: 'LimitExceededException',
        486: 'InternalServerErrorException',
      },
      detail: {
        tags: [],
        description:
          'Deletes an Cloud9 development environment. If an Amazon EC2 instance is connected to the environment, also terminates the instance.',
        operationId: 'DeleteEnvironment',
      },
    },
  )
