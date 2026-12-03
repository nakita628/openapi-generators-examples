import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreationTimestampSchema,
  DeleteRepositoryRequestSchema,
  DeleteRepositoryResponseSchema,
  ForceFlagSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
  RepositorySchema,
  RepositoryNameSchema,
  RepositoryNotEmptyExceptionSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceDeleterepositoryModel } from './model'

export const xAmzTargetSpencerfrontendserviceDeleterepository = new Elysia()
  .model({
    Arn: ArnSchema,
    CreationTimestamp: CreationTimestampSchema,
    DeleteRepositoryRequest: DeleteRepositoryRequestSchema,
    DeleteRepositoryResponse: DeleteRepositoryResponseSchema,
    ForceFlag: ForceFlagSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegistryId: RegistryIdSchema,
    Repository: RepositorySchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotEmptyException: RepositoryNotEmptyExceptionSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
    Url: UrlSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.DeleteRepository', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceDeleterepositoryModel.DeleteRepositoryHeaders,
    body: 'DeleteRepositoryRequest',
    response: {
      200: 'DeleteRepositoryResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'RepositoryNotFoundException',
      483: 'RepositoryNotEmptyException',
      484: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a repository in a public registry. If the repository contains images, you must either manually delete all images in the repository or use the <code>force</code> option. This option deletes all images on your behalf before deleting the repository.',
      operationId: 'DeleteRepository',
    },
  })
