import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateDatasetRequestSchema,
  CreateDatasetResponseSchema,
  DatasetArnSchema,
  DatasetNameSchema,
  DatasetSchemaSchema,
  DatasetStatusSchema,
  IdempotenceTokenSchema,
  InlineDataSchemaSchema,
  InternalServerExceptionSchema,
  NameOrArnSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceCreatedatasetModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceCreatedataset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateDatasetRequest: CreateDatasetRequestSchema,
    CreateDatasetResponse: CreateDatasetResponseSchema,
    DatasetArn: DatasetArnSchema,
    DatasetName: DatasetNameSchema,
    DatasetSchema: DatasetSchemaSchema,
    DatasetStatus: DatasetStatusSchema,
    IdempotenceToken: IdempotenceTokenSchema,
    InlineDataSchema: InlineDataSchemaSchema,
    InternalServerException: InternalServerExceptionSchema,
    NameOrArn: NameOrArnSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwslookoutequipmentfrontendserviceCreatedatasetModel.CreateDatasetHeaders,
      body: 'CreateDatasetRequest',
      response: {
        200: 'CreateDatasetResponse',
        480: 'ValidationException',
        481: 'ConflictException',
        482: 'ThrottlingException',
        483: 'ServiceQuotaExceededException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Creates a container for a collection of data being ingested for analysis. The dataset contains the metadata describing where the data is and what the data actually looks like. In other words, it contains the location of the data source, the data schema, and other information. A dataset also contains any tags associated with the ingested data. ',
        operationId: 'CreateDataset',
      },
    },
  )
