import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DatasetIdentifierSchema,
  DeleteDatasetRequestSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceDeletedatasetModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceDeletedataset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DatasetIdentifier: DatasetIdentifierSchema,
    DeleteDatasetRequest: DeleteDatasetRequestSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwslookoutequipmentfrontendserviceDeletedatasetModel.DeleteDatasetHeaders,
      body: 'DeleteDatasetRequest',
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'ThrottlingException',
        482: 'InternalServerException',
        483: 'AccessDeniedException',
        484: 'ConflictException',
        485: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          " Deletes a dataset and associated artifacts. The operation will check to see if any inference scheduler or data ingestion job is currently using the dataset, and if there isn't, the dataset, its metadata, and any associated data stored in S3 will be deleted. This does not affect any models that used this dataset for training and evaluation, but does prevent it from being used in the future. ",
        operationId: 'DeleteDataset',
      },
    },
  )
