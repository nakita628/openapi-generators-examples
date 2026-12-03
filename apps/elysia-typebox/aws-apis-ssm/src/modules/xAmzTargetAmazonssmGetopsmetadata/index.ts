import { Elysia } from 'elysia'
import {
  GetOpsMetadataMaxResultsSchema,
  GetOpsMetadataRequestSchema,
  GetOpsMetadataResultSchema,
  InternalServerErrorSchema,
  MetadataMapSchema,
  MetadataValueSchema,
  MetadataValueStringSchema,
  NextTokenSchema,
  OpsMetadataArnSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  OpsMetadataNotFoundExceptionSchema,
  OpsMetadataResourceIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetopsmetadataModel } from './model'

export const xAmzTargetAmazonssmGetopsmetadata = new Elysia()
  .model({
    GetOpsMetadataMaxResults: GetOpsMetadataMaxResultsSchema,
    GetOpsMetadataRequest: GetOpsMetadataRequestSchema,
    GetOpsMetadataResult: GetOpsMetadataResultSchema,
    InternalServerError: InternalServerErrorSchema,
    MetadataMap: MetadataMapSchema,
    MetadataValue: MetadataValueSchema,
    MetadataValueString: MetadataValueStringSchema,
    NextToken: NextTokenSchema,
    OpsMetadataArn: OpsMetadataArnSchema,
    OpsMetadataInvalidArgumentException: OpsMetadataInvalidArgumentExceptionSchema,
    OpsMetadataNotFoundException: OpsMetadataNotFoundExceptionSchema,
    OpsMetadataResourceId: OpsMetadataResourceIdSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetOpsMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmGetopsmetadataModel.GetOpsMetadataHeaders,
    body: 'GetOpsMetadataRequest',
    response: {
      200: 'GetOpsMetadataResult',
      480: 'OpsMetadataNotFoundException',
      481: 'OpsMetadataInvalidArgumentException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'View operational metadata related to an application in Application Manager.',
      operationId: 'GetOpsMetadata',
    },
  })
