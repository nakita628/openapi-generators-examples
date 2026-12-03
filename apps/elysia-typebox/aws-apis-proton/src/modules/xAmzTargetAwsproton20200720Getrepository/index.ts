import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  GetRepositoryInputSchema,
  GetRepositoryOutputSchema,
  InternalServerExceptionSchema,
  RepositorySchema,
  RepositoryArnSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetrepositoryModel } from './model'

export const xAmzTargetAwsproton20200720Getrepository = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    GetRepositoryInput: GetRepositoryInputSchema,
    GetRepositoryOutput: GetRepositoryOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    Repository: RepositorySchema,
    RepositoryArn: RepositoryArnSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetRepository', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GetrepositoryModel.GetRepositoryHeaders,
    body: 'GetRepositoryInput',
    response: {
      200: 'GetRepositoryOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Get detail data for a linked repository.',
      operationId: 'GetRepository',
    },
  })
