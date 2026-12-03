import { Elysia } from 'elysia'
import {
  DeleteOpsMetadataRequestSchema,
  DeleteOpsMetadataResultSchema,
  InternalServerErrorSchema,
  OpsMetadataArnSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  OpsMetadataNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeleteopsmetadataModel } from './model'

export const xAmzTargetAmazonssmDeleteopsmetadata = new Elysia()
  .model({
    DeleteOpsMetadataRequest: DeleteOpsMetadataRequestSchema,
    DeleteOpsMetadataResult: DeleteOpsMetadataResultSchema,
    InternalServerError: InternalServerErrorSchema,
    OpsMetadataArn: OpsMetadataArnSchema,
    OpsMetadataInvalidArgumentException: OpsMetadataInvalidArgumentExceptionSchema,
    OpsMetadataNotFoundException: OpsMetadataNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteOpsMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeleteopsmetadataModel.DeleteOpsMetadataHeaders,
    body: 'DeleteOpsMetadataRequest',
    response: {
      200: 'DeleteOpsMetadataResult',
      480: 'OpsMetadataNotFoundException',
      481: 'OpsMetadataInvalidArgumentException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Delete OpsMetadata related to an application.',
      operationId: 'DeleteOpsMetadata',
    },
  })
