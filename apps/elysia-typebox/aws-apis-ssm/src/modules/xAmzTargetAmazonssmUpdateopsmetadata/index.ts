import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  MetadataKeySchema,
  MetadataKeysToDeleteListSchema,
  MetadataMapSchema,
  MetadataValueSchema,
  MetadataValueStringSchema,
  OpsMetadataArnSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  OpsMetadataKeyLimitExceededExceptionSchema,
  OpsMetadataNotFoundExceptionSchema,
  OpsMetadataTooManyUpdatesExceptionSchema,
  UpdateOpsMetadataRequestSchema,
  UpdateOpsMetadataResultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmUpdateopsmetadataModel } from './model'

export const xAmzTargetAmazonssmUpdateopsmetadata = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    MetadataKey: MetadataKeySchema,
    MetadataKeysToDeleteList: MetadataKeysToDeleteListSchema,
    MetadataMap: MetadataMapSchema,
    MetadataValue: MetadataValueSchema,
    MetadataValueString: MetadataValueStringSchema,
    OpsMetadataArn: OpsMetadataArnSchema,
    OpsMetadataInvalidArgumentException: OpsMetadataInvalidArgumentExceptionSchema,
    OpsMetadataKeyLimitExceededException: OpsMetadataKeyLimitExceededExceptionSchema,
    OpsMetadataNotFoundException: OpsMetadataNotFoundExceptionSchema,
    OpsMetadataTooManyUpdatesException: OpsMetadataTooManyUpdatesExceptionSchema,
    UpdateOpsMetadataRequest: UpdateOpsMetadataRequestSchema,
    UpdateOpsMetadataResult: UpdateOpsMetadataResultSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.UpdateOpsMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmUpdateopsmetadataModel.UpdateOpsMetadataHeaders,
    body: 'UpdateOpsMetadataRequest',
    response: {
      200: 'UpdateOpsMetadataResult',
      480: 'OpsMetadataNotFoundException',
      481: 'OpsMetadataInvalidArgumentException',
      482: 'OpsMetadataKeyLimitExceededException',
      483: 'OpsMetadataTooManyUpdatesException',
      484: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Amazon Web Services Systems Manager calls this API operation when you edit OpsMetadata in Application Manager.',
      operationId: 'UpdateOpsMetadata',
    },
  })
