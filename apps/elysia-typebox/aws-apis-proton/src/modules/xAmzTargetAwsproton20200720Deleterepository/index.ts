import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  DeleteRepositoryInputSchema,
  DeleteRepositoryOutputSchema,
  InternalServerExceptionSchema,
  RepositorySchema,
  RepositoryArnSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720DeleterepositoryModel } from './model'

export const xAmzTargetAwsproton20200720Deleterepository = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteRepositoryInput: DeleteRepositoryInputSchema,
    DeleteRepositoryOutput: DeleteRepositoryOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    Repository: RepositorySchema,
    RepositoryArn: RepositoryArnSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.DeleteRepository', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720DeleterepositoryModel.DeleteRepositoryHeaders,
    body: 'DeleteRepositoryInput',
    response: {
      200: 'DeleteRepositoryOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'De-register and unlink your repository.',
      operationId: 'DeleteRepository',
    },
  })
