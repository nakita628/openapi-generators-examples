import { Elysia } from 'elysia'
import {
  CreateOpsMetadataRequestSchema,
  CreateOpsMetadataResultSchema,
  InternalServerErrorSchema,
  MetadataMapSchema,
  MetadataValueSchema,
  MetadataValueStringSchema,
  OpsMetadataAlreadyExistsExceptionSchema,
  OpsMetadataArnSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  OpsMetadataLimitExceededExceptionSchema,
  OpsMetadataResourceIdSchema,
  OpsMetadataTooManyUpdatesExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmCreateopsmetadataModel } from './model'

export const xAmzTargetAmazonssmCreateopsmetadata = new Elysia()
  .model({
    CreateOpsMetadataRequest: CreateOpsMetadataRequestSchema,
    CreateOpsMetadataResult: CreateOpsMetadataResultSchema,
    InternalServerError: InternalServerErrorSchema,
    MetadataMap: MetadataMapSchema,
    MetadataValue: MetadataValueSchema,
    MetadataValueString: MetadataValueStringSchema,
    OpsMetadataAlreadyExistsException: OpsMetadataAlreadyExistsExceptionSchema,
    OpsMetadataArn: OpsMetadataArnSchema,
    OpsMetadataInvalidArgumentException: OpsMetadataInvalidArgumentExceptionSchema,
    OpsMetadataLimitExceededException: OpsMetadataLimitExceededExceptionSchema,
    OpsMetadataResourceId: OpsMetadataResourceIdSchema,
    OpsMetadataTooManyUpdatesException: OpsMetadataTooManyUpdatesExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.CreateOpsMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmCreateopsmetadataModel.CreateOpsMetadataHeaders,
    body: 'CreateOpsMetadataRequest',
    response: {
      200: 'CreateOpsMetadataResult',
      480: 'OpsMetadataAlreadyExistsException',
      481: 'OpsMetadataTooManyUpdatesException',
      482: 'OpsMetadataInvalidArgumentException',
      483: 'OpsMetadataLimitExceededException',
      484: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type.',
      operationId: 'CreateOpsMetadata',
    },
  })
