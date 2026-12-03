import { Elysia } from 'elysia'
import {
  BadRequestSchema,
  ClientRequestTokenSchema,
  DataRepositoryAssociationIdSchema,
  DataRepositoryAssociationNotFoundSchema,
  DataRepositoryLifecycleSchema,
  DeleteDataInFileSystemSchema,
  DeleteDataRepositoryAssociationRequestSchema,
  DeleteDataRepositoryAssociationResponseSchema,
  IncompatibleParameterErrorSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301DeletedatarepositoryassociationModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Deletedatarepositoryassociation = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    DataRepositoryAssociationId: DataRepositoryAssociationIdSchema,
    DataRepositoryAssociationNotFound: DataRepositoryAssociationNotFoundSchema,
    DataRepositoryLifecycle: DataRepositoryLifecycleSchema,
    DeleteDataInFileSystem: DeleteDataInFileSystemSchema,
    DeleteDataRepositoryAssociationRequest: DeleteDataRepositoryAssociationRequestSchema,
    DeleteDataRepositoryAssociationResponse: DeleteDataRepositoryAssociationResponseSchema,
    IncompatibleParameterError: IncompatibleParameterErrorSchema,
    InternalServerError: InternalServerErrorSchema,
    ServiceLimitExceeded: ServiceLimitExceededSchema,
  })
  .post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwssimbaapiserviceV20180301DeletedatarepositoryassociationModel.DeleteDataRepositoryAssociationHeaders,
      body: 'DeleteDataRepositoryAssociationRequest',
      response: {
        200: 'DeleteDataRepositoryAssociationResponse',
        480: 'BadRequest',
        481: 'IncompatibleParameterError',
        482: 'DataRepositoryAssociationNotFound',
        483: 'ServiceLimitExceeded',
        484: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Deletes a data repository association on an Amazon FSx for Lustre file system. Deleting the data repository association unlinks the file system from the Amazon S3 bucket. When deleting a data repository association, you have the option of deleting the data in the file system that corresponds to the data repository association. Data repository associations are supported for all file systems except for <code>Scratch_1</code> deployment type.',
        operationId: 'DeleteDataRepositoryAssociation',
      },
    },
  )
