import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  EnvironmentDescriptionSchema,
  EnvironmentIdSchema,
  EnvironmentNameSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  LimitExceededExceptionSchema,
  ManagedCredentialsActionSchema,
  NotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateEnvironmentRequestSchema,
  UpdateEnvironmentResultSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceUpdateenvironmentModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceUpdateenvironment = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    EnvironmentDescription: EnvironmentDescriptionSchema,
    EnvironmentId: EnvironmentIdSchema,
    EnvironmentName: EnvironmentNameSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ManagedCredentialsAction: ManagedCredentialsActionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateEnvironmentRequest: UpdateEnvironmentRequestSchema,
    UpdateEnvironmentResult: UpdateEnvironmentResultSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscloud9workspacemanagementserviceUpdateenvironmentModel.UpdateEnvironmentHeaders,
      body: 'UpdateEnvironmentRequest',
      response: {
        200: 'UpdateEnvironmentResult',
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
        description: 'Changes the settings of an existing Cloud9 development environment.',
        operationId: 'UpdateEnvironment',
      },
    },
  )
