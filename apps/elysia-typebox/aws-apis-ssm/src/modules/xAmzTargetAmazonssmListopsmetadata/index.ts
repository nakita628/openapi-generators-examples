import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  InternalServerErrorSchema,
  ListOpsMetadataMaxResultsSchema,
  ListOpsMetadataRequestSchema,
  ListOpsMetadataResultSchema,
  NextTokenSchema,
  OpsMetadataSchema,
  OpsMetadataArnSchema,
  OpsMetadataFilterSchema,
  OpsMetadataFilterKeySchema,
  OpsMetadataFilterListSchema,
  OpsMetadataFilterValueSchema,
  OpsMetadataFilterValueListSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  OpsMetadataListSchema,
  OpsMetadataResourceIdSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmListopsmetadataModel } from './model'

export const xAmzTargetAmazonssmListopsmetadata = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    InternalServerError: InternalServerErrorSchema,
    ListOpsMetadataMaxResults: ListOpsMetadataMaxResultsSchema,
    ListOpsMetadataRequest: ListOpsMetadataRequestSchema,
    ListOpsMetadataResult: ListOpsMetadataResultSchema,
    NextToken: NextTokenSchema,
    OpsMetadata: OpsMetadataSchema,
    OpsMetadataArn: OpsMetadataArnSchema,
    OpsMetadataFilter: OpsMetadataFilterSchema,
    OpsMetadataFilterKey: OpsMetadataFilterKeySchema,
    OpsMetadataFilterList: OpsMetadataFilterListSchema,
    OpsMetadataFilterValue: OpsMetadataFilterValueSchema,
    OpsMetadataFilterValueList: OpsMetadataFilterValueListSchema,
    OpsMetadataInvalidArgumentException: OpsMetadataInvalidArgumentExceptionSchema,
    OpsMetadataList: OpsMetadataListSchema,
    OpsMetadataResourceId: OpsMetadataResourceIdSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.ListOpsMetadata', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonssmListopsmetadataModel.ListOpsMetadataQuery,
    headers: XAmzTargetAmazonssmListopsmetadataModel.ListOpsMetadataHeaders,
    body: 'ListOpsMetadataRequest',
    response: {
      200: 'ListOpsMetadataResult',
      480: 'OpsMetadataInvalidArgumentException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Amazon Web Services Systems Manager calls this API operation when displaying all Application Manager OpsMetadata objects or blobs.',
      operationId: 'ListOpsMetadata',
    },
  })
